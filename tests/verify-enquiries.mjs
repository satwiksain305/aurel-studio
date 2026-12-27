import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const {
  chromium,
} = require("../.npm-cache/tools/node_modules/playwright-core");
const valid = {
  full_name: "  Aurel Synthetic QA ",
  email: "QA@EXAMPLE.COM",
  phone: "+1 (202) 555-0123",
  project_type: "renovation",
  source_page: "/",
};

export async function verify({ pg, app, stopApp, origin, key, stopDatabase }) {
  const endpoint = origin + "/api/enquiries";
  async function send(data, headers = {}) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", origin, ...headers },
      body: typeof data === "string" ? data : JSON.stringify(data),
    });
    const output = await response.json();
    assert.equal(output.ok, response.status === 201);
    assert(!JSON.stringify(output).includes("example.com"));
    if (response.status === 429)
      assert.equal(response.headers.get("retry-after"), "600");
    return response.status;
  }
  await app("");
  assert.equal(await send(valid), 503);
  assert.equal((await fetch(endpoint)).status, 405);
  for (const [body, status, headers] of [
    ["{", 400],
    ["null", 422],
    [{}, 422],
    [{ ...valid, email: "a@b..com" }, 422],
    [{ ...valid, phone: "123" }, 422],
    [{ ...valid, project_type: "unlisted" }, 422],
    [{ ...valid, property_type: "other" }, 422],
    [{ ...valid, source_page: "/admin" }, 422],
    [{ ...valid, status: "closed" }, 422],
    [{ ...valid, full_name: "x".repeat(101) }, 422],
    [{ ...valid, message: "x".repeat(2001) }, 422],
    [{ ...valid, estimated_budget: "100" }, 422],
    [{ ...valid, estimated_budget: -2 }, 422],
    [{ ...valid, estimated_budget: 1.1 }, 422],
    [{ ...valid, website: "filled" }, 403],
    [valid, 403, { origin: "https://example.com" }],
    [valid, 415, { "content-type": "text/plain" }],
    ["x".repeat(16385), 413],
  ])
    assert.equal(await send(body, headers), status);
  const streamed = await fetch(endpoint, {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: (async function* () {
      yield "a".repeat(15000);
      yield "a".repeat(1385);
    })(),
    duplex: "half",
  });
  assert.equal(streamed.status, 413);
  console.log("Missing credentials, method and 19 rejection checks passed");
  await stopApp();
  await app(key);
  const grants = await pg.query(
    readFileSync("supabase/tests/permissions.sql", "utf8"),
  );
  assert.equal(grants.rows.length, 3);
  for (const role of grants.rows) {
    assert(
      role.rls &&
        !role.can_read &&
        !role.can_insert &&
        !role.can_update &&
        !role.can_delete,
    );
    assert.equal(role.can_submit, role.rolname === "service_role");
  }
  // Deliberately suppress a write in this isolated cluster to exercise the row-count guard.
  await pg.query(
    "create function private.skip_synthetic() returns trigger language plpgsql as $$ begin return null; end; $$; create trigger skip_synthetic before insert on private.enquiries for each row execute function private.skip_synthetic()",
  );
  assert.equal(await send(valid), 503);
  assert.equal(
    (await pg.query("select count(*) from private.enquiries")).rows[0].count,
    "0",
  );
  await pg.query("drop trigger skip_synthetic on private.enquiries");
  console.log("Permission report checked and unconfirmed insert refused");
  const pair = await Promise.all([send(valid), send(valid)]);
  assert.deepEqual(pair.sort(), [201, 409]);
  const query = () =>
    pg.query(
      "select * from private.enquiries where email like '%@example.com' order by created_at",
    );
  let { rows } = await query();
  assert.equal(rows.length, 1);
  const row = rows[0];
  assert(row.id && row.created_at && row.updated_at);
  assert.equal(row.status, "new");
  assert.equal(row.phone, "+12025550123");
  assert.equal(row.full_name, "Aurel Synthetic QA");
  assert.equal(row.email, "qa@example.com");
  assert.equal(row.estimated_budget, null);
  console.log(
    "Concurrent insert confirmed once with normalized columns and defaults",
  );
  await pg.query(
    "update private.enquiries set status='contacted' where id=$1",
    [row.id],
  );
  assert((await query()).rows[0].updated_at > row.updated_at);
  for (const role of [
    "anon",
    "authenticated",
    "service_role",
    "aurel_writer",
  ]) {
    await pg.query("set role " + role);
    try {
      for (const sql of [
        "select * from private.enquiries",
        "update private.enquiries set status='closed'",
        "delete from private.enquiries",
        ...(role === "aurel_writer"
          ? []
          : ["insert into private.enquiries default values"]),
      ])
        await assert.rejects(pg.query(sql), { code: "42501" });
      if (role === "anon" || role === "authenticated")
        await assert.rejects(
          pg.query(
            "select public.aurel_submit_enquiry(null,null,null,null,null,null,null,null,null,null)",
          ),
          { code: "42501" },
        );
    } finally {
      await pg.query("reset role");
    }
  }
  assert.equal(
    (
      await pg.query(
        "select relrowsecurity as enabled from pg_class where oid='private.enquiries'::regclass",
      )
    ).rows[0].enabled,
    true,
  );
  console.log(
    "RLS enabled, visitor CRUD/RPC and direct backend access denied, timestamps checked",
  );

  const browser = await chromium.launch({ channel: "msedge" });
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({
        viewport: { width, height: 870 },
        reducedMotion: "reduce",
        hasTouch: width === 390,
      });
      page.setDefaultTimeout(9000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.name));
      let posts = 0;
      page.on("request", (r) => {
        if (r.url() === endpoint) posts++;
      });
      const mobile = width === 390;
      await page.goto(origin + (mobile ? "/" : "/estimate"));
      await page.waitForTimeout(800);
      await page.selectOption("[name=property]", "Commercial");
      await page.selectOption("[name=tier]", "Luxury");
      await page.fill("[name=area]", "1200");
      await page.click(".fields button");
      assert.match(await page.innerText("output"), /30,00,000.*42,00,000/);
      if (!mobile) {
        await page.click(".range a");
        await page.waitForURL("**/contact?property=Commercial#enquiry");
        await page.waitForFunction(
          () =>
            document.getElementById("property_type")?.value === "commercial",
        );
        await page.fill("#estimated_budget", "200000");
      } else {
        await page.click('.estimate a[href^="/estimate"]');
        await page.waitForFunction(
          () => document.querySelector("[name=area]")?.value === "1200",
        );
        assert.match(await page.innerText("output"), /30,00,000.*42,00,000/);
        await page.goto(
          origin + "/estimate?property=Residential&area=10&area=20",
        );
        await page.waitForFunction(() =>
          document.querySelector("output")?.textContent.includes("unknown"),
        );
        await page.goto(origin);
        await page.waitForTimeout(500);
      }
      const button = page.locator("#enquiry button");
      await button.click();
      await page.waitForSelector("#full_name:focus");
      assert.equal(posts, 0);
      await page.fill("#full_name", "Synthetic Visitor");
      await page.fill("#phone", "+12025550124");
      await page.fill("#email", "qa" + width + "@example.com");
      await page.selectOption("#project_type", "renovation");
      await page.fill("#message", "Synthetic Phase 4 test");
      if (mobile) {
        await page.route(endpoint, (route) => route.abort(), { times: 1 });
        await button.click();
        await page.waitForSelector("#enquiry [role=alert]");
        assert.equal(await page.inputValue("#full_name"), "Synthetic Visitor");
        posts = 0;
      }
      const response = page.waitForResponse((r) => r.url() === endpoint);
      await button.evaluate((el) => {
        el.click();
        el.click();
      });
      assert.equal((await response).status(), 201);
      await page.waitForFunction(() =>
        document
          .querySelector("#enquiry [role=status]")
          ?.textContent.includes("received"),
      );
      assert.equal(await page.inputValue("#email"), "");
      assert.equal(posts, 1);
      const saved = (await query()).rows.find(
        (r) => r.email === "qa" + width + "@example.com",
      );
      assert.equal(saved.source_page, mobile ? "/" : "/contact");
      assert.equal(saved.property_type, mobile ? null : "commercial");
      assert.equal(saved.estimated_budget, mobile ? null : "200000");
      assert.equal(saved.message, "Synthetic Phase 4 test");
      assert.equal(errors.length, 0);
      console.log(
        "Edge",
        width,
        "confirmed form to PostgreSQL, reset and double-click prevention",
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
  const attempts = await Promise.all(
    [1, 2, 3, 4].map((i) =>
      send({ ...valid, message: "Synthetic attempt " + i }),
    ),
  );
  assert.deepEqual(attempts.sort(), [201, 201, 429, 429]);
  rows = (await query()).rows;
  assert.equal(rows.length, 5);
  await pg.query(
    "update private.enquiry_limits set expires_at=now()-interval '1 second'",
  );
  assert.equal(
    await send({ ...valid, message: "Synthetic expiry check" }),
    201,
  );
  rows = (await query()).rows;
  assert.equal(rows.length, 6);
  await pg.query("alter role authenticator nologin");
  await pg.query(
    "select pg_terminate_backend(pid) from pg_stat_activity where usename='authenticator' and datname=current_database()",
  );
  assert.equal(
    await send({ ...valid, message: "Synthetic connection failure" }),
    503,
  );
  await stopDatabase();
  assert.equal(await send({ ...valid, message: "Outage" }), 503);
  assert.equal((await query()).rows.length, 6);
  const cleanup = await pg.query(
    "delete from private.enquiries where id=any($1::uuid[])",
    [rows.map((row) => row.id)],
  );
  assert.equal(cleanup.rowCount, 6);
  assert.equal((await query()).rows.length, 0);
  console.log(
    "Atomic limit, expiry, lost DB connection and gateway outage passed. Six synthetic records removed.",
  );
}
