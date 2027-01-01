import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { sessionCookieOptions } from "./auth.cookies";

// Locally the website and the API share "localhost", so a mistake here only shows once the site is live.
describe("the session cookie", () => {
  test("live, it belongs to the website's host, so both the site and its API get it", () => {
    const options = sessionCookieOptions({ NODE_ENV: "production", CLIENT_ORIGIN: "https://sanad.example.com" });
    assert.equal(options.domain, "sanad.example.com");
    assert.equal(options.secure, true);
  });

  test("on localhost it names no domain and works without https", () => {
    const options = sessionCookieOptions({ NODE_ENV: "development", CLIENT_ORIGIN: "http://localhost:3000" });
    assert.equal(options.domain, undefined);
    assert.equal(options.secure, false);
  });

  test("page scripts can never read it", () => {
    for (const NODE_ENV of ["production", "development"] as const) {
      assert.equal(sessionCookieOptions({ NODE_ENV, CLIENT_ORIGIN: "http://localhost:3000" }).httpOnly, true);
    }
  });
});
