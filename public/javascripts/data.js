const resources = {
  work: { name: "Nama", position: "Posisi" },
  project: { title: "Judul", description: "Deskripsi" },
  blog: { title: "Judul", excerpt: "Ringkasan" },
};
const dates = { createdAt: "Dibuat", updatedAt: "Terakhir diubah" };

const picker = document.getElementById("data-resource");
const head = document.getElementById("data-head");
const rows = document.getElementById("data-rows");
const info = document.getElementById("data-info");
const previous = document.getElementById("data-previous");
const next = document.getElementById("data-next");
let params;
let lastRequest = 0;

const create = (tag, props = {}, ...children) => {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
};
const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    : "-";
const showMessage = (text) =>
  rows.replaceChildren(create("tr", {}, create("td", { colSpan: 4, textContent: text })));

async function load() {
  const request = ++lastRequest;
  const columns = resources[picker.value];
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value));

  try {
    const response = await fetch(`/api/public/${picker.value}?${query}`);
    const { data, pagination, error } = await response.json();
    // A slower, older request must not replace newer results
    if (request !== lastRequest) return;
    if (!response.ok) throw new Error(error);

    rows.replaceChildren(
      ...data.map((item) =>
        create(
          "tr",
          {},
          ...Object.keys(columns).map((key) =>
            create("td", { className: "truncate", textContent: item[key] || "-", title: item[key] || "" })
          ),
          ...Object.keys(dates).map((key) => create("td", { textContent: formatDate(item[key]) }))
        )
      )
    );
    if (!data.length) showMessage("Tidak ada data yang cocok atau ditampilkan ke publik.");
    info.textContent = `Halaman ${pagination.page} dari ${pagination.totalPages || 1}, total ${pagination.total} data`;
    previous.disabled = pagination.page <= 1;
    next.disabled = pagination.page >= pagination.totalPages;
  } catch (error) {
    if (request !== lastRequest) return;
    showMessage(`Gagal memuat data: ${error.message}`);
    info.textContent = "";
    previous.disabled = next.disabled = true;
  }
}

function sortBy(key) {
  params.order = params.sortBy === key && params.order === "asc" ? "desc" : "asc";
  params.sortBy = key;
  params.page = 1;
  head.querySelectorAll("th").forEach((th) => {
    const isActive = th.dataset.key === key;
    const ascending = params.order === "asc";
    if (isActive) th.ariaSort = ascending ? "ascending" : "descending";
    else th.removeAttribute("aria-sort");
    th.querySelector("button span").textContent = !isActive ? "↕" : ascending ? "↑" : "↓";
  });
  load();
}

function createHeader(key, label, isSearchable) {
  const button = create("button", { type: "button", className: "btn", onclick: () => sortBy(key) });
  button.dataset.variant = "ghost";
  button.dataset.size = "sm";
  button.append(label, " ", create("span", { textContent: "↕", ariaHidden: "true" }));
  const th = create("th", {}, button);
  th.dataset.key = key;

  if (isSearchable) {
    const search = create("input", { type: "search", className: "input", placeholder: "Cari...", ariaLabel: `Cari ${label}` });
    let timer;
    search.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        params[key] = search.value.trim();
        params.page = 1;
        load();
      }, 300);
    });
    // A pending search must not leak into another table
    picker.addEventListener("change", () => clearTimeout(timer), { once: true });
    th.append(search);
  }
  return th;
}

function showResource() {
  params = { page: 1, limit: 5 };
  head.replaceChildren(
    ...Object.entries(resources[picker.value]).map(([key, label]) => createHeader(key, label, true)),
    ...Object.entries(dates).map(([key, label]) => createHeader(key, label, false))
  );
  load();
}

document.querySelectorAll("time").forEach((time) => {
  time.textContent = formatDate(time.dateTime);
});
picker.addEventListener("change", showResource);
previous.addEventListener("click", () => { params.page -= 1; load(); });
next.addEventListener("click", () => { params.page += 1; load(); });
showResource();
