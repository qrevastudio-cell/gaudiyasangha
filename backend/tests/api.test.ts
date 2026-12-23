import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createApp } from "../src/app";

let server: http.Server;
let baseUrl: string;

describe("International Gaudiya Sangha API", () => {
  before(async () => {
    const app = createApp();
    server = app.listen(0);
    const addr = server.address();
    if (!addr || typeof addr === "string") {
      throw new Error("Failed to bind test port");
    }
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(() => {
    server.close();
  });

  it("GET /health returns ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean };
    assert.equal(json.ok, true);
  });

  it("GET /api/branches returns all 22 branch slots", async () => {
    const res = await fetch(`${baseUrl}/api/branches`);
    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean; data: unknown[] };
    assert.equal(json.ok, true);
    assert.equal(json.data.length, 22);
  });

  it("GET /api/centres returns 6 primary holy centres", async () => {
    const res = await fetch(`${baseUrl}/api/centres`);
    assert.equal(res.status, 200);
    const json = (await res.json()) as { ok: boolean; data: unknown[] };
    assert.equal(json.data.length, 6);
  });

  it("POST /api/contact validates and accepts valid enquiry", async () => {
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "invalid", subject: "x", message: "short" }),
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Devotee Test",
        email: "seeker@example.org",
        subject: "General Inquiry",
        message: "Seeking information about Sri Dham Mayapur darshan.",
      }),
    });
    assert.equal(okRes.status, 201);
  });

  it("GET /api/contact blocks unauthenticated admin access", async () => {
    const res = await fetch(`${baseUrl}/api/contact`);
    assert.ok(res.status === 401 || res.status === 503);
  });
});
