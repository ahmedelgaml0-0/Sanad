import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { Types } from "mongoose";
import { defaultAvatarFor, PLANT_PEOPLE, randomPlantPerson, SPRIGS } from "./avatars";

describe("the avatar you get before choosing one", () => {
  test("is always a plain sprig, so nobody is given a look they didn't choose", () => {
    const sprigs: readonly string[] = SPRIGS;
    const given = Array.from({ length: 200 }, () => defaultAvatarFor(new Types.ObjectId()));

    for (const avatar of given) assert.ok(sprigs.includes(avatar), avatar);
    assert.equal(new Set(given).size, SPRIGS.length, "and every sprig gets used");
  });

  test("stays the same for the same person", () => {
    const id = new Types.ObjectId();
    assert.equal(defaultAvatarFor(id), defaultAvatarFor(id.toString()));
  });
});

test("a demo guest can get any of the plant people", () => {
  const given = new Set(Array.from({ length: 300 }, randomPlantPerson));
  assert.deepEqual([...given].sort(), [...PLANT_PEOPLE].sort());
});
