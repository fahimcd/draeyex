import { describe, expect, it } from "vitest";
import { isExternalPackUrl } from "@/lib/externalPackUrl";

describe("isExternalPackUrl", () => {
  it("accepts an externally hosted HTTPS pack file", () => {
    expect(isExternalPackUrl("https://cdn.example.com/packs/draeyex.zip")).toBe(true);
  });

  it("rejects app storage object URLs", () => {
    expect(isExternalPackUrl("https://project.supabase.co/storage/v1/object/public/packs/file.zip")).toBe(false);
  });

  it("rejects app asset URLs", () => {
    expect(isExternalPackUrl("https://draeyex.lovable.app/__l5e/assets-v1/id/file.zip")).toBe(false);
  });

  it("rejects non-HTTPS and relative URLs", () => {
    expect(isExternalPackUrl("http://cdn.example.com/file.zip")).toBe(false);
    expect(isExternalPackUrl("/downloads/file.zip")).toBe(false);
  });
});