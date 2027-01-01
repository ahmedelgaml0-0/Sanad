import { after, before, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../../app";
import { cookieFrom } from "../../test/cookies";
import { connectTestDB, disconnectTestDB, resetTestDB } from "../../test/db";
import { signUpAs } from "../../test/users";
import { SESSION_COOKIE } from "../auth/auth.tokens";
import { AVATARS } from "../users/avatars";
import { User } from "../users/user.model";
import { Circle } from "./circle.model";
import { CIRCLE_SLUGS, DEMO_CIRCLES } from "./circles.catalog";
import { syncCatalog } from "./circles.repository";
import { Membership } from "./membership.model";

const api = request(app);
const list = (cookie?: string) => api.get("/api/v1/circles").set("Cookie", cookie ?? "");
const show = (slug: string, cookie?: string) => api.get(`/api/v1/circles/${slug}`).set("Cookie", cookie ?? "");
const join = (slug: string, cookie: string) => api.put(`/api/v1/circles/${slug}/membership`).set("Cookie", cookie);
const leave = (slug: string, cookie: string) => api.delete(`/api/v1/circles/${slug}/membership`).set("Cookie", cookie);
const hideCircles = (cookie: string) => api.patch("/api/v1/me/profile").set("Cookie", cookie).send({ showCircles: false });

before(connectTestDB);
beforeEach(async () => {
  await resetTestDB();
  await syncCatalog();
});
after(disconnectTestDB);

describe("the shipped circles", () => {
  test("are listed in catalog order, readable without signing in", async () => {
    const res = await list();
    assert.equal(res.status, 200);
    assert.deepEqual(
      res.body.circles,
      CIRCLE_SLUGS.map((slug) => ({ slug, memberCount: 0, joined: false, members: [] })),
    );
  });

  test("syncing again (every server start) creates no duplicates and keeps the ids memberships point at", async () => {
    const before = await Circle.find().sort({ order: 1 }).lean();
    await syncCatalog();
    const after = await Circle.find().sort({ order: 1 }).lean();
    assert.deepEqual(after.map((c) => c._id.toString()), before.map((c) => c._id.toString()));
  });

  test("an unknown circle is a 404 everywhere", async () => {
    const maya = await signUpAs("Maya");
    for (const res of [await show("knitting"), await join("knitting", maya.cookie), await leave("knitting", maya.cookie)]) {
      assert.equal(res.status, 404);
      assert.equal(res.body.code, "CIRCLE_NOT_FOUND");
    }
  });

  test("an expired or broken session reads them as a visitor instead of failing", async () => {
    const res = await list("sanad_session=not-a-real-token");
    assert.equal(res.status, 200);
    assert.ok(res.body.circles.every((c: { joined: boolean }) => !c.joined));
  });
});

describe("joining and leaving", () => {
  test("joining twice is one membership and counts once", async () => {
    const maya = await signUpAs("Maya");

    const first = await join("migraine", maya.cookie);
    const second = await join("migraine", maya.cookie);
    assert.equal(first.status, 200);
    assert.deepEqual(second.body.circle, { slug: "migraine", memberCount: 1, joined: true });
    assert.equal(await Membership.countDocuments(), 1);

    const listed = (await list(maya.cookie)).body.circles.find((c: { slug: string }) => c.slug === "migraine");
    assert.equal(listed.memberCount, 1);
    assert.equal(listed.joined, true);
    assert.equal(listed.members.length, 1);
  });

  test("joins sent at the same instant still make one membership", async () => {
    const maya = await signUpAs("Maya");
    const results = await Promise.all(Array.from({ length: 5 }, () => join("migraine", maya.cookie)));
    assert.ok(results.every((res) => res.status === 200));
    assert.equal(await Membership.countDocuments(), 1);
  });

  test("leaving twice, or leaving a circle you never joined, changes nothing more", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");
    await join("migraine", maya.cookie);
    await join("migraine", omar.cookie);

    await leave("migraine", maya.cookie);
    const again = await leave("migraine", maya.cookie);
    assert.equal(again.status, 200);
    assert.deepEqual(again.body.circle, { slug: "migraine", memberCount: 1, joined: false });

    const never = await leave("chronic-pain", maya.cookie);
    assert.deepEqual(never.body.circle, { slug: "chronic-pain", memberCount: 0, joined: false });
  });

  test("needs a signed-in person", async () => {
    assert.equal((await api.put("/api/v1/circles/migraine/membership")).status, 401);
    assert.equal((await api.delete("/api/v1/circles/migraine/membership")).status, 401);
  });

  test("the count follows memberships even when the database removes them itself (expired demos)", async () => {
    const demo = await api.post("/api/v1/auth/demo");
    // Not one of the circles a demo starts in, so this membership comes from joining.
    assert.equal((await join("chronic-pain", cookieFrom(demo, SESSION_COOKIE))).body.circle.memberCount, 1);
    assert.equal(await Membership.countDocuments({ expiresAt: null }), 0, "a demo's memberships all expire with the demo");

    // What the TTL monitor does: a raw delete that no app code sees.
    await Membership.collection.deleteMany({});
    assert.equal((await show("chronic-pain")).body.circle.memberCount, 0);
  });
});

describe("the circles you start in", () => {
  const joinedBy = async (cookie: string) =>
    (await list(cookie)).body.circles.filter((c: { joined: boolean }) => c.joined).map((c: { slug: string }) => c.slug);

  test("a demo starts in exactly the demo circles", async () => {
    const demo = await api.post("/api/v1/auth/demo");
    assert.deepEqual(await joinedBy(cookieFrom(demo, SESSION_COOKIE)), DEMO_CIRCLES);
  });

  test("and those memberships end when the demo does", async () => {
    await api.post("/api/v1/auth/demo");
    const demo = await User.findOne({ isDemo: true }).lean();
    const memberships = await Membership.find().lean();
    assert.equal(memberships.length, DEMO_CIRCLES.length);
    // A membership without this date would outlive its user and stay in the counts forever.
    for (const membership of memberships) assert.deepEqual(membership.expiresAt, demo?.expiresAt);
  });

  test("a real account starts in none: joining a health circle is the person's own choice", async () => {
    const maya = await signUpAs("Maya");
    assert.deepEqual(await joinedBy(maya.cookie), []);
  });
});

describe("who shows up in a circle's header", () => {
  test("members see a few faces, visitors only the count, and people who hide their circles are counted but not shown", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");
    const lina = await signUpAs("Lina");
    for (const person of [maya, omar, lina]) await join("migraine", person.cookie);
    await hideCircles(omar.cookie);

    const visitor = (await show("migraine")).body.circle;
    assert.equal(visitor.memberCount, 3);
    assert.deepEqual(visitor.members, []);

    const listedToVisitor = (await list()).body.circles.find((c: { slug: string }) => c.slug === "migraine");
    assert.deepEqual(listedToVisitor.members, [], "the list hides faces from visitors too");

    const member = (await show("migraine", maya.cookie)).body.circle;
    assert.equal(member.memberCount, 3);
    assert.equal(member.members.length, 2, "Omar hid his circles");
    for (const m of member.members) {
      assert.deepEqual(Object.keys(m), ["avatar"], "faces only: no ids or names");
      assert.ok(AVATARS.includes(m.avatar));
    }
  });
});

describe("circles on profiles", () => {
  test("your circles appear on your profile, and on others' views only while you show them", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");
    await join("crohns-ibd", omar.cookie);
    await join("migraine", omar.cookie);

    const own = (await api.get("/api/v1/me/profile").set("Cookie", omar.cookie)).body.profile;
    assert.deepEqual(own.circles, [{ slug: "migraine" }, { slug: "crohns-ibd" }], "catalog order");

    const seen = () => api.get(`/api/v1/users/${omar.id}/profile`).set("Cookie", maya.cookie);
    assert.deepEqual((await seen()).body.profile.circles, [{ slug: "migraine" }, { slug: "crohns-ibd" }]);
    await hideCircles(omar.cookie);
    assert.equal((await seen()).body.profile.circles, null);
  });
});
