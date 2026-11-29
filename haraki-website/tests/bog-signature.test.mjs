// Unit test for the Bank of Georgia callback signature check.
// Run: npm test   (uses Node's built-in test runner and TypeScript type stripping, Node >= 22.18)
import assert from "node:assert/strict";
import { generateKeyPairSync, createSign } from "node:crypto";
import { test } from "node:test";
import { verifyBogSignature } from "../src/lib/payments/bog-signature.ts";

const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const publicPem = publicKey.export({ type: "spki", format: "pem" });
const otherPem = generateKeyPairSync("rsa", { modulusLength: 2048 }).publicKey.export({ type: "spki", format: "pem" });

const body = JSON.stringify({
  event: "order_payment",
  body: { id: "bog-123", external_order_id: "HRK-261129-ABC123", order_status: { key: "completed" } },
});
const sign = (data) => createSign("RSA-SHA256").update(data, "utf8").sign(privateKey, "base64");

test("accepts a valid signature over the raw body", () => {
  assert.equal(verifyBogSignature(body, sign(body), publicPem), true);
});

test("accepts a PEM stored with escaped newlines (env var style)", () => {
  assert.equal(verifyBogSignature(body, sign(body), publicPem.replace(/\n/g, "\\n")), true);
});

test("rejects a tampered body", () => {
  const tampered = body.replace("completed", "rejected");
  assert.equal(verifyBogSignature(tampered, sign(body), publicPem), false);
});

test("rejects a re-serialised body (signature must cover the exact raw bytes)", () => {
  const reserialised = JSON.stringify(JSON.parse(body), null, 2);
  assert.equal(verifyBogSignature(reserialised, sign(body), publicPem), false);
});

test("rejects a signature made with a different key", () => {
  assert.equal(verifyBogSignature(body, sign(body), otherPem), false);
});

test("rejects missing or garbage signatures and keys", () => {
  assert.equal(verifyBogSignature(body, null, publicPem), false);
  assert.equal(verifyBogSignature(body, "", publicPem), false);
  assert.equal(verifyBogSignature(body, "not-base64!!", publicPem), false);
  assert.equal(verifyBogSignature(body, sign(body), ""), false);
  assert.equal(verifyBogSignature(body, sign(body), "-----BEGIN PUBLIC KEY-----\nnope\n-----END PUBLIC KEY-----"), false);
});
