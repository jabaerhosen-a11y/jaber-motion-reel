import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("public site settings access", () => {
  it("limits public reads to the homepage settings row", () => {
    const migration = readFileSync(
      resolve(process.cwd(), "drizzle/migrations/0001_scope_public_site_settings_read.sql"),
      "utf8",
    );

    expect(migration).toMatch(
      /CREATE POLICY "settings public read" ON public\.site_settings FOR SELECT TO anon, authenticated USING \(id = 1\)/i,
    );
    expect(migration).not.toMatch(/USING\s*\(\s*true\s*\)/i);
  });
});