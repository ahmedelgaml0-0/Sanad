import { after, before, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../../app";
import { connectTestDB, disconnectTestDB, resetTestDB } from "../../test/db";
import { signUpAs } from "../../test/users";
import { AVATARS, PLANT_PEOPLE } from "../users/avatars";
import { User } from "../users/user.model";

const api = request(app);
const mine = (cookie: string) => api.get("/api/v1/me/profile").set("Cookie", cookie);
const theirs = (cookie: string, id: string) => api.get(`/api/v1/users/${id}/profile`).set("Cookie", cookie);
const edit = (cookie: string, body: object) => api.patch("/api/v1/me/profile").set("Cookie", cookie).send(body);

before(connectTestDB);
beforeEach(resetTestDB);
after(disconnectTestDB);

describe("your own profile", () => {
  test("starts with sensible defaults and a stable avatar", async () => {
    const maya = await signUpAs("Maya");
    const { profile } = (await mine(maya.cookie)).body;

    assert.equal(profile.penName, "Maya");
    assert.equal(profile.bio, "");
    assert.deepEqual(profile.conditions, []);
    assert.equal(profile.showCircles, true);
    assert.equal(profile.isMe, true);
    assert.ok(AVATARS.includes(profile.avatar));
    assert.equal((await mine(maya.cookie)).body.profile.avatar, profile.avatar, "same avatar on every visit");
  });

  test("can be edited: trimmed, duplicate tags dropped, and the new name shows everywhere", async () => {
    const maya = await signUpAs("Maya");
    const res = await edit(maya.cookie, {
      penName: "  Maya Rose ",
      bio: " Living with Crohn's since 2019. ",
      conditions: ["Crohn's", "crohn's", "Chronic fatigue"],
      avatar: "fern",
      showCircles: false,
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.profile.penName, "Maya Rose");
    assert.equal(res.body.profile.bio, "Living with Crohn's since 2019.");
    assert.deepEqual(res.body.profile.conditions, ["Crohn's", "Chronic fatigue"]);
    assert.equal(res.body.profile.showCircles, false);
    const me = (await api.get("/api/v1/auth/me").set("Cookie", maya.cookie)).body.user;
    assert.equal(me.penName, "Maya Rose");
    assert.equal(me.avatar, "fern");
  });

  test("a chosen plant person is what you and everyone else see", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");

    for (const avatar of PLANT_PEOPLE) {
      assert.equal((await edit(maya.cookie, { avatar })).status, 200, avatar);
      assert.equal((await mine(maya.cookie)).body.profile.avatar, avatar);
    }
    assert.equal((await theirs(omar.cookie, maya.id)).body.profile.avatar, PLANT_PEOPLE.at(-1));
  });

  test("refuses bad input and fields the profile form doesn't own, changing nothing", async () => {
    const maya = await signUpAs("Maya");
    const invalid = [
      { bio: "x".repeat(161) },
      { conditions: ["a", "b", "c", "d"] },
      { conditions: ["x"] },
      { avatar: "dragon" },
      { penName: " " },
      { isDemo: true },
      { emailVerifiedAt: new Date().toISOString() },
      { email: "someone-else@example.com" },
    ];
    for (const body of invalid) {
      const res = await edit(maya.cookie, body);
      assert.equal(res.status, 400, JSON.stringify(body));
      assert.equal(res.body.code, "VALIDATION_ERROR");
    }
    const stored = await User.findById(maya.id).lean();
    assert.equal(stored?.email, "maya@example.com");
    assert.equal(stored?.emailVerifiedAt, undefined);
    assert.equal(stored?.bio, "");
  });

  test("needs a signed-in person", async () => {
    assert.equal((await api.get("/api/v1/me/profile")).status, 401);
    assert.equal((await api.patch("/api/v1/me/profile").send({ bio: "hi" })).status, 401);
  });
});

describe("someone else's profile", () => {
  test("shows only public fields: no email, no settings", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");
    await edit(omar.cookie, { bio: "Learning to pace myself." });

    const { profile } = (await theirs(maya.cookie, omar.id)).body;
    assert.deepEqual(Object.keys(profile).sort(), ["avatar", "bio", "circles", "conditions", "id", "isDemo", "isMe", "joinedAt", "penName"]);
    assert.equal(profile.bio, "Learning to pace myself.");
    assert.equal(profile.isMe, false);
  });

  test("hidden circles are hidden from others, but not from you", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");

    assert.deepEqual((await theirs(maya.cookie, omar.id)).body.profile.circles, []);
    await edit(omar.cookie, { showCircles: false });
    assert.equal((await theirs(maya.cookie, omar.id)).body.profile.circles, null);
    assert.deepEqual((await mine(omar.cookie)).body.profile.circles, []);
  });

  test("an unknown or malformed id is a 404", async () => {
    const maya = await signUpAs("Maya");
    for (const id of ["64b7f0c2a1b2c3d4e5f60718", "not-an-id"]) {
      const res = await theirs(maya.cookie, id);
      assert.equal(res.status, 404);
      assert.equal(res.body.code, "PROFILE_NOT_FOUND");
    }
  });

  test("a demo account has a profile too", async () => {
    const maya = await signUpAs("Maya");
    const demo = await api.post("/api/v1/auth/demo");
    const { profile } = (await theirs(maya.cookie, demo.body.user.id)).body;
    assert.equal(profile.isDemo, true);
    assert.ok(profile.penName.startsWith("Guest "));
  });
});
