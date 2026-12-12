import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers, sortUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham", city: "Gwenborough" },
  { id: 2, name: "Ervin Howell", city: "Wisokyburgh" },
];

test("search is case-insensitive", () => {
  const result = filterUsers(users, { search: " ERVIN " });
  assert.deepEqual(
    result.map((u) => u.id),
    [2],
  );
});

test("favorites only keeps saved ids", () => {
  const result = filterUsers(users, { favOnly: true, favs: [1] });
  assert.deepEqual(
    result.map((u) => u.id),
    [1],
  );
});

test("empty list gives an empty array", () => {
  assert.deepEqual(filterUsers([]), []);
});

test("throws if users is not an array", () => {
  assert.throws(() => filterUsers(null), TypeError);
});

test("sorts by name without changing the original list", () => {
  const result = sortUsers(users, "name");
  assert.deepEqual(
    result.map((u) => u.id),
    [2, 1],
  );
  assert.equal(users[0].id, 1);
});

test("sorts by city", () => {
  const result = sortUsers([...users].reverse(), "city");
  assert.deepEqual(
    result.map((u) => u.id),
    [1, 2],
  );
});
