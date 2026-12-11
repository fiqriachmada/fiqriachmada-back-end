const { test } = require("node:test");
const assert = require("node:assert");
const { Op } = require("sequelize");
const paginate = require("../configs/paginate");

const options = {
  searchable: ["title"],
  sortable: ["title"],
  defaultSort: ["createdAt", "DESC"],
  where: { isActive: true },
};

const run = async (params) => {
  let query;
  const model = {
    name: "projects",
    rawAttributes: { title: { field: "title" } },
    findAndCountAll: async (received) => {
      query = received;
      return { rows: [], count: 25 };
    },
  };
  const { pagination } = await paginate(model, params, options);
  return { query, pagination };
};

test("paginate uses safe defaults and limits", async () => {
  const { query, pagination } = await run({});
  assert.deepEqual(pagination, { page: 1, limit: 10, total: 25, totalPages: 3 });
  assert.deepEqual(query.order[0], ["createdAt", "DESC"]);

  for (const bad of ["-1", "0", "abc", ["x"], {}]) {
    assert.equal((await run({ page: bad, limit: bad })).query.offset, 0);
  }
  assert.equal((await run({ limit: "9999" })).query.limit, 100);
  assert.equal((await run({ page: "3", limit: "5" })).query.offset, 10);
});

test("paginate only sorts and searches allowed columns", async () => {
  const sorted = await run({ sortBy: "title", order: "desc" });
  assert.deepEqual(sorted.query.order[0], ["title", "DESC"]);
  const hidden = await run({ sortBy: "password", order: "drop", isActive: "0" });
  assert.deepEqual(hidden.query.order[0], ["createdAt", "DESC"]);
  assert.deepEqual(hidden.query.where[Op.and], [{ isActive: true }]);
  assert.equal((await run({ title: "Web" })).query.where[Op.and].length, 2);
});
