import { describe, expect, it } from "vitest";
import { decryptSecret, encryptSecret } from "../src/security/crypto.js";

describe("token encryption", () => {
  it("round-trips a secret", () => {
    const enc = encryptSecret("ghp_example_token_value");
    expect(enc).not.toContain("ghp_example");
    expect(decryptSecret(enc)).toBe("ghp_example_token_value");
  });
  it("rejects tampered payloads", () => {
    const enc = encryptSecret("secret");
    const tampered = enc.slice(0, -4) + "AAAA";
    expect(() => decryptSecret(tampered)).toThrow();
  });
});
