import { create, createHeader, createSearch, formatDate, markSort, nextOrder } from "./table.js";

const head = document.getElementById("route-head");
const body = document.getElementById("route-rows");
const limit = document.getElementById("route-limit");
const info = document.getElementById("route-info");
const previous = document.getElementById("route-previous");
const next = document.getElementById("route-next");
const columns = ["Method", "Path", "Akses", "Dibuat", "Terakhir diubah"];

const routes = [...body.rows].map((row) => ({
  row,
  // Dates compare by their ISO value, not by the formatted text
  values: columns.map((_, index) => {
    const cell = row.cells[index];
    return cell.querySelector("time")?.dateTime || cell.textContent.trim();
  }),
}));
body.querySelectorAll("time").forEach((time) => {
  time.textContent = formatDate(time.dateTime);
});
const filters = {};
let sort = {};
let page = 1;

function render() {
  const size = Number(limit.value);
  const matches = routes.filter(({ values }) =>
    Object.entries(filters).every(([index, text]) => values[index].toLowerCase().includes(text))
  );
  if (sort.key) {
    const direction = sort.order === "asc" ? 1 : -1;
    matches.sort((a, b) => direction * a.values[sort.key].localeCompare(b.values[sort.key]));
  }
  const totalPages = Math.ceil(matches.length / size) || 1;

  body.replaceChildren(...matches.slice((page - 1) * size, page * size).map(({ row }) => row));
  if (!matches.length) {
    body.append(create("tr", {}, create("td", { colSpan: 6, textContent: "Tidak ada route yang cocok." })));
  }
  info.textContent = `Halaman ${page} dari ${totalPages}, total ${matches.length} route`;
  previous.disabled = page <= 1;
  next.disabled = page >= totalPages;
}

function sortBy(key) {
  sort = { key, order: nextOrder(sort, key) };
  page = 1;
  markSort(head, key, sort.order);
  render();
}

function createSelect(index) {
  const options = [...new Set(routes.map(({ values }) => values[index]))];
  return create(
    "select",
    { className: "select", ariaLabel: `Filter ${columns[index]}` },
    new Option("Semua", ""),
    ...options.map((text) => new Option(text, text))
  );
}

const controls = { 0: createSelect(0), 1: createSearch("Path"), 2: createSelect(2) };
for (const [index, control] of Object.entries(controls)) {
  control.addEventListener("input", () => {
    filters[index] = control.value.trim().toLowerCase();
    page = 1;
    render();
  });
}
head.replaceChildren(
  ...columns.map((label, index) => createHeader(String(index), label, sortBy, controls[index])),
  create("th", { textContent: "Test", className: "plain" })
);

limit.addEventListener("change", () => { page = 1; render(); });
previous.addEventListener("click", () => { page -= 1; render(); });
next.addEventListener("click", () => { page += 1; render(); });
render();
