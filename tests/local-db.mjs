// Windows-only isolated integration harness. See docs/SUPABASE_SETUP.md.
// Never reads a hosted URL or key. All processes use loopback and ephemeral secrets.
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { createHmac, randomBytes } from "node:crypto";
import { readFileSync, mkdtempSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const { Client } = require("../.npm-cache/pg17/node_modules/pg");
const bin = path.resolve(
  ".npm-cache/pg17/node_modules/@embedded-postgres/windows-x64/native/bin",
);
const cluster = mkdtempSync(path.join(tmpdir(), "aurel-synthetic-"));
const password = randomBytes(32).toString("hex");
const jwtSecret = randomBytes(32).toString("hex");
const pgPort = 55158;
const pg = new Client({
  host: "127.0.0.1",
  port: pgPort,
  user: "postgres",
  database: "postgres",
  password,
});
const rpcPort = 55159;
const dbURL = "http://127.0.0.1:55160";
const origin = "http://127.0.0.1:3114";
const appEnv = {
  ...process.env,
  SUPABASE_URL: dbURL,
  ENQUIRY_ORIGIN: origin,
  VERCEL: "0",
  ENQUIRY_RATE_SECRET: randomBytes(32).toString("hex"),
};
function token(role) {
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const payload = [
    encode({ alg: "HS256", typ: "JWT" }),
    encode({ role, exp: Math.floor(Date.now() / 1000) + 600 }),
  ].join(".");
  return (
    payload +
    "." +
    createHmac("sha256", jwtSecret).update(payload).digest("base64url")
  );
}
const key = token("service_role");
const run = (exe, args, options = {}) =>
  spawn(exe, args, { windowsHide: true, stdio: "ignore", ...options });
const ctl = (args) =>
  spawnSync(path.join(bin, "pg_ctl.exe"), ["-D", cluster, ...args], {
    windowsHide: true,
    stdio: "ignore",
    timeout: 30000,
  });
let rest, next;
async function ready(url, child) {
  for (let n = 0; n < 80; n++) {
    if (child.exitCode !== null)
      throw Error("Local process exited " + child.exitCode);
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await delay(250);
  }
  throw Error("Local service startup timed out");
}
async function app(secret) {
  next = run(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      "3114",
    ],
    { env: { ...appEnv, SUPABASE_SECRET_KEY: secret } },
  );
  await ready(origin, next);
}
async function stop(process) {
  if (!process || process.exitCode !== null || process.signalCode) return;
  await new Promise((resolve) => {
    process.once("exit", resolve);
    process.kill();
  });
}
// Supabase's gateway removes /rest/v1. Forward the original credential and body
// unchanged to real PostgREST. Never manufacture a response for an insert.
const gateway = createServer(async (req, res) => {
  try {
    if (
      req.url !== "/rest/v1/rpc/aurel_submit_enquiry" ||
      req.method !== "POST"
    ) {
      res.writeHead(404).end();
      return;
    }
    const response = await fetch(
      "http://127.0.0.1:" + rpcPort + "/rpc/aurel_submit_enquiry",
      {
        method: "POST",
        body: req,
        duplex: "half",
        headers: {
          "content-type": "application/json",
          authorization: req.headers.authorization,
        },
      },
    );
    res
      .writeHead(response.status, { "content-type": "application/json" })
      .end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(503).end();
  }
});

async function main() {
  for (const port of [pgPort, rpcPort, 55160, 3114]) {
    const probe = createServer();
    await new Promise((resolve, reject) =>
      probe.once("error", reject).listen(port, "127.0.0.1", resolve),
    );
    await new Promise((resolve) => probe.close(resolve));
  }
  const pwfile = cluster + ".pw";
  writeFileSync(pwfile, password, { flag: "wx", mode: 0o600 });
  const init = spawnSync(
    path.join(bin, "initdb.exe"),
    [
      "-D",
      cluster,
      "-U",
      "postgres",
      "-A",
      "scram-sha-256",
      "--pwfile=" + pwfile,
      "-E",
      "UTF8",
      "--locale=C",
    ],
    { windowsHide: true, encoding: "utf8" },
  );
  unlinkSync(pwfile);
  if (init.status !== 0)
    throw Error(
      "initdb failed " +
        init.status +
        " " +
        (init.error?.code ?? "") +
        init.stderr?.replaceAll(password, "[redacted]").slice(-300),
    );
  assert.equal(
    ctl(["-o", "-h 127.0.0.1 -p " + pgPort, "-w", "start"]).status,
    0,
    "pg_ctl start",
  );
  await pg.connect();
  await pg.query(
    "create role anon nologin;create role authenticated nologin;create role service_role nologin bypassrls;create role authenticator login noinherit password '" +
      password +
      "';grant anon,authenticated,service_role to authenticator;",
  );
  await pg.query(
    readFileSync("supabase/migrations/20261227095515_enquiries.sql", "utf8"),
  );
  console.log(
    "Migration committed in isolated PostgreSQL",
    (await pg.query("show server_version")).rows[0].server_version,
  );
  rest = run(path.resolve(".npm-cache/postgrest12/postgrest.exe"), [], {
    env: {
      ...process.env,
      Path: bin + ";" + process.env.Path,
      PGRST_DB_URI:
        "postgresql://authenticator:" +
        password +
        "@127.0.0.1:" +
        pgPort +
        "/postgres",
      PGRST_DB_ANON_ROLE: "anon",
      PGRST_DB_SCHEMAS: "public",
      PGRST_JWT_SECRET: jwtSecret,
      PGRST_SERVER_PORT: String(rpcPort),
      PGRST_SERVER_HOST: "127.0.0.1",
    },
  });
  await ready("http://127.0.0.1:" + rpcPort, rest);
  await new Promise((resolve) => gateway.listen(55160, "127.0.0.1", resolve));
  console.log("PostgREST ready");
  const { verify } = await import("./verify-enquiries.mjs");
  await verify({
    pg,
    app,
    stopApp: () => stop(next),
    origin,
    key,
    stopDatabase: () => stop(rest),
  });
}
try {
  await main();
} catch (error) {
  console.error(
    "Test failure",
    error.code ?? error.name,
    error.message
      .replaceAll(password, "[redacted]")
      .replaceAll(key, "[redacted]")
      .slice(0, 400),
    error.stack?.split("\n").find((s) => s.includes("tests/")),
  );
  process.exitCode = 1;
} finally {
  await stop(next);
  gateway.close();
  await stop(rest);
  await pg.end().catch(() => {});
  ctl(["-m", "fast", "-w", "stop"]);
}
