import assert from "node:assert/strict";
import { createContext } from "astro/middleware";
import { onRequest } from "@middleware";
import { describe, expect, it, vi } from "vitest";

describe("security headers middleware", () => {
  const context = createContext({ request: new Request("https://casungo.top/"), defaultLocale: "it" });

  it("adds the default security headers to a downstream response", async () => {
    const next = vi.fn(async () => new Response("OK"));

    const response = await onRequest(context, next);

    assert.ok(response instanceof Response);
    expect(next).toHaveBeenCalledOnce();
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(response.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(response.headers.get("X-Frame-Options")).toBe("DENY");
    expect(response.headers.get("Permissions-Policy")).toBe("camera=(), microphone=(), geolocation=()");
  });

  it("preserves downstream headers, status and body", async () => {
    const headers = {
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      "x-frame-options": "SAMEORIGIN",
      "permissions-policy": "camera=(self)",
      "cache-control": "no-store",
    };
    const downstream = new Response("Created", { status: 201, statusText: "Created", headers });

    const response = await onRequest(context, async () => downstream);

    assert.ok(response instanceof Response);
    for (const [name, value] of Object.entries(headers)) {
      expect(response.headers.get(name)).toBe(value);
    }
    expect(response.status).toBe(201);
    expect(response.statusText).toBe("Created");
    expect(await response.text()).toBe("Created");
  });
});
