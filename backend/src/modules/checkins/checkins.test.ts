import { after, before, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "../../app";
import { cookieFrom } from "../../test/cookies";
import { connectTestDB, disconnectTestDB, resetTestDB } from "../../test/db";
import { signUpAs } from "../../test/users";
import { SESSION_COOKIE } from "../auth/auth.tokens";
import { User } from "../users/user.model";
import { CheckIn } from "./checkin.model";
import { dayIn } from "./days";

const api = request(app);
const cairo = "Africa/Cairo";
const save = (cookie: string, body: object) => api.put("/api/v1/checkins/today").set("Cookie", cookie).send(body);
const today = (cookie: string) => api.get("/api/v1/checkins/today").set("Cookie", cookie);
const recent = (cookie: string) => api.get("/api/v1/checkins/recent").set("Cookie", cookie);

before(connectTestDB);
beforeEach(resetTestDB);
after(disconnectTestDB);

describe("saving today's check-in", () => {
  test("saves it, and saving again the same day replaces it", async () => {
    const maya = await signUpAs("Maya");
    assert.equal((await today(maya.cookie)).body.checkIn, null);

    await save(maya.cookie, { mood: "low", note: "A slow morning.", timeZone: cairo }).expect(200);
    const res = await save(maya.cookie, { mood: "good", note: "Better by evening.", timeZone: cairo });

    assert.equal(res.body.checkIn.mood, "good");
    assert.deepEqual((await today(maya.cookie)).body.checkIn, { day: dayIn(cairo), mood: "good", note: "Better by evening." });
    assert.equal(await CheckIn.countDocuments(), 1);
  });

  test("refuses a bad mood, a long note, or a made-up time zone", async () => {
    const maya = await signUpAs("Maya");
    for (const body of [
      { mood: "ecstatic", timeZone: cairo },
      { mood: "okay", note: "x".repeat(501), timeZone: cairo },
      { mood: "okay", timeZone: "Mars/Olympus_Mons" },
      { mood: "okay" },
    ]) {
      const res = await save(maya.cookie, body);
      assert.equal(res.status, 400, JSON.stringify(body));
    }
    assert.equal(await CheckIn.countDocuments(), 0);
  });

  test("a demo's check-ins expire together with the demo account", async () => {
    const demo = await api.post("/api/v1/auth/demo");
    const cookie = cookieFrom(demo, SESSION_COOKIE);
    await save(cookie, { mood: "okay", timeZone: cairo }).expect(200);

    const user = await User.findById(demo.body.user.id).lean();
    const checkIn = await CheckIn.findOne().lean();
    assert.equal(checkIn?.expiresAt?.getTime(), user?.expiresAt?.getTime());
  });
});

describe("the 30-day strip", () => {
  test("returns 30 days, oldest first, ending today, with empty days as null", async () => {
    const maya = await signUpAs("Maya");
    await save(maya.cookie, { mood: "great", timeZone: cairo });

    const { days } = (await recent(maya.cookie)).body;
    assert.equal(days.length, 30);
    assert.deepEqual(days.at(-1), { day: dayIn(cairo), mood: "great" });
    assert.ok(days.slice(0, -1).every((d: { mood: unknown }) => d.mood === null));
    assert.ok(days[0].day < days[29].day);
  });

  test("'today' follows the person's own time zone", async () => {
    // UTC+14 and UTC-11 are 25 hours apart, so their dates always differ.
    const maya = await signUpAs("Maya");
    // Both the save and the strip must use it: the mood has to land on the strip's last day.
    await save(maya.cookie, { mood: "okay", timeZone: "Pacific/Kiritimati" });
    assert.deepEqual((await recent(maya.cookie)).body.days.at(-1), { day: dayIn("Pacific/Kiritimati"), mood: "okay" });

    await save(maya.cookie, { mood: "good", timeZone: "Pacific/Pago_Pago" });
    assert.deepEqual((await recent(maya.cookie)).body.days.at(-1), { day: dayIn("Pacific/Pago_Pago"), mood: "good" });
    assert.notEqual(dayIn("Pacific/Kiritimati"), dayIn("Pacific/Pago_Pago"));
  });
});

describe("privacy", () => {
  test("nobody else can see your check-ins, by any route", async () => {
    const maya = await signUpAs("Maya");
    const omar = await signUpAs("Omar");
    await save(maya.cookie, { mood: "veryLow", note: "Hard day.", timeZone: cairo });

    assert.equal((await today(omar.cookie)).body.checkIn, null);
    assert.ok((await recent(omar.cookie)).body.days.every((d: { mood: unknown }) => d.mood === null));
    const profile = (await api.get(`/api/v1/users/${maya.id}/profile`).set("Cookie", omar.cookie)).body.profile;
    assert.ok(!JSON.stringify(profile).includes("veryLow") && !JSON.stringify(profile).includes("Hard day"));
  });

  test("needs a signed-in person", async () => {
    assert.equal((await api.get("/api/v1/checkins/recent")).status, 401);
    assert.equal((await api.put("/api/v1/checkins/today").send({ mood: "okay", timeZone: cairo })).status, 401);
  });
});
