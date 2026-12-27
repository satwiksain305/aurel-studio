import "server-only";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { createClient } from "@supabase/supabase-js";
import { enquirySchema } from "@/lib/enquiry";

export const runtime = "nodejs";
const limit = 16 * 1024;
const headers = { "Cache-Control": "no-store" };

function fail(status: number, code: string, fields?: Record<string, string>) {
  return Response.json(
    { ok: false, code, fields },
    {
      status,
      headers: status === 429 ? { ...headers, "Retry-After": "600" } : headers,
    },
  );
}

async function readJson(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return fail(400, "invalid_json");
  const raw = new Uint8Array(limit);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.byteLength > limit) {
        void reader.cancel().catch(() => {});
        return fail(413, "invalid_payload");
      }
      raw.set(value, size);
      size += value.byteLength;
    }
    return JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(raw.subarray(0, size)),
    ) as unknown;
  } catch {
    return fail(400, "invalid_json");
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (process.env.PORTFOLIO_DEMO === "1") return fail(403, "request_rejected");
  const origin = process.env.ENQUIRY_ORIGIN;
  if (!origin) return fail(503, "unavailable");
  if (
    request.headers.get("origin") !== origin ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    return fail(403, "request_rejected");
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
      "application/json" ||
    request.headers.has("content-encoding")
  )
    return fail(415, "invalid_payload");
  if (Number(request.headers.get("content-length")) > limit)
    return fail(413, "invalid_payload");

  const body = await readJson(request);
  if (body instanceof Response) return body;
  if (body && typeof body === "object" && "website" in body) {
    if (body.website !== "") return fail(403, "request_rejected");
    Reflect.deleteProperty(body, "website");
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        typeof field === "string" &&
        Object.hasOwn(enquirySchema.shape, field)
      )
        fields[field] ??= issue.message;
    }
    return fail(422, "validation_failed", fields);
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  const secret = process.env.ENQUIRY_RATE_SECRET;
  const hosted = process.env.VERCEL === "1";
  const ip = hosted
    ? request.headers.get("x-vercel-forwarded-for")
    : "127.0.0.1";
  // A local preview shares one bucket. Never trust client-supplied proxy headers there.
  if (
    !url ||
    !key ||
    !secret ||
    secret.length < 32 ||
    !ip ||
    !isIP(ip) ||
    (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) &&
      (hosted || !/^http:\/\/127\.0\.0\.1:\d+$/.test(url)))
  )
    return fail(503, "unavailable");

  try {
    const hash = (value: string) =>
      createHmac("sha256", secret).update(value).digest("hex");
    const e = parsed.data;
    const db = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) =>
          fetch(input, { ...init, redirect: "error", cache: "no-store" }),
      },
    });
    const { data, error, status } = await db
      .rpc("aurel_submit_enquiry", {
        p_client: hash("ip:" + ip),
        p_fingerprint: hash(
          JSON.stringify([
            ip,
            e.full_name,
            e.email,
            e.phone,
            e.project_type,
            e.property_type,
            e.estimated_budget,
            e.message,
          ]),
        ),
        p_full_name: e.full_name,
        p_email: e.email,
        p_phone: e.phone,
        p_project_type: e.project_type,
        p_property_type: e.property_type ?? null,
        p_estimated_budget: e.estimated_budget ?? null,
        p_message: e.message ?? null,
        p_source_page: e.source_page ?? null,
      })
      .retry(false)
      .abortSignal(AbortSignal.timeout(8000));
    if (error?.code === "PT429") return fail(429, "rate_limited");
    if (error?.code === "PT409") return fail(409, "duplicate");
    if (error || !status) return fail(503, "unavailable");
    if (data !== true) return fail(500, "storage_failed");
    return Response.json(
      { ok: true, message: "Enquiry received." },
      { status: 201, headers },
    );
  } catch {
    return fail(503, "unavailable");
  }
}
