process.env.IMAGEKIT_PRIVATE_KEY = "test";

const { test } = require("node:test");
const assert = require("node:assert");
const listRoutes = require("../configs/listRoutes");

test("every route has dates, run `npm run route-dates` if this fails", () => {
  for (const { path, createdAt, updatedAt } of listRoutes()) {
    assert.ok(createdAt <= updatedAt, `${path} has no valid dates`);
  }
});
