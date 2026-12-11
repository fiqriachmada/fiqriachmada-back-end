// Shared by the route table and the data table
export const create = (tag, props = {}, ...children) => {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
};

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    : "-";

export function createHeader(key, label, onSort, filter) {
  const button = create("button", { type: "button", className: "btn", onclick: () => onSort(key) });
  button.dataset.variant = "ghost";
  button.dataset.size = "sm";
  button.append(label, " ", create("span", { textContent: "↕", ariaHidden: "true" }));

  const th = create("th", {}, button);
  th.dataset.key = key;
  if (filter) th.append(filter);
  return th;
}

export const createSearch = (label) =>
  create("input", { type: "search", className: "input", placeholder: "Cari...", ariaLabel: `Cari ${label}` });

export const nextOrder = (sort, key) => (sort.key === key && sort.order === "asc" ? "desc" : "asc");

export function markSort(head, key, order) {
  head.querySelectorAll("th[data-key]").forEach((th) => {
    const isActive = th.dataset.key === key;
    if (isActive) th.ariaSort = order === "asc" ? "ascending" : "descending";
    else th.removeAttribute("aria-sort");
    th.querySelector("button span").textContent = !isActive ? "↕" : order === "asc" ? "↑" : "↓";
  });
}
