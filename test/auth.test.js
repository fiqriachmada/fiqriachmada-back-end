process.env.JWT_SECRET_KEY = "test-secret";
process.env.IMAGEKIT_PRIVATE_KEY = "test";

const { test } = require("node:test");
const assert = require("node:assert");
const jwt = require("jsonwebtoken");
const app = require("../app");
const db = require("../models");
const protectedRouter = require("../routes/protected");

const admin = { isActive: true, userTypeId: "usr-type-super-admin" };
const users = {
  admin,
  inactive: { ...admin, isActive: false },
  regular: { isActive: true, userTypeId: "usr-type-regular" },
};

test("protected routes are POST only and need an active super admin", async (t) => {
  t.mock.method(db.users, "findByPk", async (id) => users[id] || null);
  const server = app.listen(0);
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}/api/protected`;
  const status = async (path, id, secret = "test-secret") => {
    const headers = id
      ? { authorization: `Bearer ${jwt.sign({ id }, secret)}` }
      : {};
    return (await fetch(base + path, { method: "POST", headers })).status;
  };

  const routes = protectedRouter.stack.filter((layer) => layer.route);
  assert.ok(routes.length > 0);
  for (const { route } of routes) {
    assert.deepEqual(Object.keys(route.methods), ["post"]);
    assert.equal(await status(route.path), 401);
    assert.equal(await status(route.path, "admin", "wrong-secret"), 403);
    for (const id of ["regular", "inactive", "deleted"]) {
      assert.equal(await status(route.path, id), 403);
    }
  }
  // 400 = passed auth, stopped by name validation before touching the DB
  assert.equal(await status("/work/add", "admin"), 400);
});
