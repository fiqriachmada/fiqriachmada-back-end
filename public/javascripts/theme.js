// Loaded in <head> without defer, so a dark page does not flash white first
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const getTheme = () => localStorage.getItem("theme") || "system";
const isDark = () => getTheme() === "dark" || (getTheme() === "system" && systemDark.matches);

const applyTheme = () => {
  document.documentElement.classList.toggle("dark", isDark());
  document.dispatchEvent(new Event("themechange"));
};

applyTheme();
systemDark.addEventListener("change", applyTheme);
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("tema");
  if (!select) return;
  select.value = getTheme();
  select.addEventListener("change", () => {
    localStorage.setItem("theme", select.value);
    applyTheme();
  });
});
