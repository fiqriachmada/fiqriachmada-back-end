process.env.JWT_SECRET_KEY = "test-secret";
process.env.IMAGEKIT_PRIVATE_KEY = "test";

const { test } = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");
const app = require("../app");

test("work writes and user creation require a valid token", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const status = async (method, path, token) => {
    const headers = token ? { authorization: `Bearer ${token}` } : {};
    return (await fetch(base + path, { method, headers })).status;
  };
  const forged = jwt.sign({ id: "1" }, "wrong-secret");
  const valid = jwt.sign({ id: "1" }, "test-secret");

  for (const [method, path] of [
    ["POST", "/work"],
    ["PUT", "/work/1"],
    ["DELETE", "/work/1"],
    ["POST", "/user"],
  ]) {
    assert.equal(await status(method, path), 401);
    assert.equal(await status(method, path, forged), 403);
  }
  // 400 = passed auth, stopped by name validation before touching the DB
  assert.equal(await status("POST", "/work", valid), 400);
  assert.equal(await status("PUT", "/work/1", valid), 400);
});
