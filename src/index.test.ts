import { SELF } from "cloudflare:test";
import { describe, it, expect } from "vitest";

describe("Worker", () => {
  it("GET / returns Hello Hono!", async () => {
    const response = await SELF.fetch("http://localhost/");
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("Hello Hono!");
  });

  it("GET /time returns current time as ISO string", async () => {
    const before = Date.now();
    const response = await SELF.fetch("http://localhost/time");
    const after = Date.now();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const body = await response.json() as { time: string };
    expect(body).toHaveProperty("time");

    const parsed = new Date(body.time).getTime();
    expect(Number.isNaN(parsed)).toBe(false);
    expect(parsed).toBeGreaterThanOrEqual(before);
    expect(parsed).toBeLessThanOrEqual(after);
  });

  it("GET /reiwa returns the current Reiwa era year", async () => {
    const response = await SELF.fetch("http://localhost/reiwa");

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const body = await response.json() as { era: string; year: number; label: string };
    const expectedYear = new Date().getFullYear() - 2018;

    expect(body.era).toBe("令和111");
    expect(body.year).toBe(expectedYear);
    expect(body.label).toBe(`令和${expectedYear}年`);
  });
});
