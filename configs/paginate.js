const { Op, col, fn, where: compare } = require("sequelize");

const toInt = (value, fallback, max) => {
  const number = parseInt(value, 10);
  return number > 0 ? Math.min(number, max) : fallback;
};

// Reads page, limit, sortBy, order and one search value per searchable column.
// Other names are ignored, so callers cannot filter or sort by hidden columns.
async function paginate(model, params, options) {
  const { searchable, sortable, defaultSort, where, ...query } = options;
  const page = toInt(params.page, 1, 1000000);
  const limit = toInt(params.limit, 10, 100);
  const isSorted = sortable.includes(params.sortBy);
  const [sortBy, defaultOrder] = isSorted ? [params.sortBy, "ASC"] : defaultSort;
  const order = { asc: "ASC", desc: "DESC" }[String(params.order).toLowerCase()];

  // LOWER because some tables use a case-sensitive collation
  const search = searchable
    .filter((name) => params[name])
    .map((name) =>
      compare(fn("LOWER", col(`${model.name}.${model.rawAttributes[name].field}`)), {
        [Op.like]: `%${String(params[name]).toLowerCase()}%`,
      })
    );

  const { rows, count } = await model.findAndCountAll({
    ...query,
    where: { [Op.and]: [where, ...search] },
    // id keeps the order stable between pages when sort values are equal
    order: [[sortBy, order || defaultOrder], ["id", "ASC"]],
    limit,
    offset: (page - 1) * limit,
  });

  return {
    data: rows,
    pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
  };
}

module.exports = paginate;
