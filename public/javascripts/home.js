const card = document.getElementById("coba");
const form = card.querySelector("form");
const submitButton = form.querySelector("button");
const path = document.getElementById("path");
const token = document.getElementById("token");
const tokenField = document.getElementById("token-field");
const bodyField = document.getElementById("body-field");
const statusBadge = document.getElementById("status");
const session = document.getElementById("sesi");
const toJson = (value) => JSON.stringify(value, null, 2);
const emptyLogin = toJson({ username: "", password: "" });

require.config({ paths: { vs: "/vendor/monaco/vs" } });
require(["vs/editor/editor.main"], () => {
  const createEditor = (id, label, options) =>
    monaco.editor.create(document.getElementById(id), {
      language: "json",
      ariaLabel: label,
      automaticLayout: true,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      wordWrap: "on",
      ...options,
    });
  const body = createEditor("body", "Body JSON");
  const result = createEditor("hasil", "Hasil", { readOnly: true });
  let method = "GET";
  let route = path.value;

  const syncTheme = () => monaco.editor.setTheme(isDark() ? "vs-dark" : "vs");
  syncTheme();
  document.addEventListener("themechange", syncTheme);

  const showResult = (text, status) => {
    result.setValue(text);
    statusBadge.hidden = !status;
    statusBadge.textContent = status || "";
    statusBadge.dataset.variant = status < 400 ? "secondary" : "destructive";
  };

  const showSession = (text, variant) => {
    session.textContent = text;
    session.dataset.variant = variant;
  };

  document.querySelectorAll("[data-method]").forEach((trigger) =>
    trigger.addEventListener("click", () => {
      method = trigger.dataset.method;
      route = trigger.dataset.path;
      path.value = route;
      tokenField.hidden = !route.startsWith("/api/protected/");
      bodyField.hidden = route !== "/api/public/user/login";
      body.setValue(bodyField.hidden ? "" : emptyLogin);
      submitButton.textContent = `Kirim ${method}`;
      showResult("");
      card.scrollIntoView();
      if (!bodyField.hidden) body.focus();
      else if (!tokenField.hidden && !token.value) token.focus({ preventScroll: true });
      else path.focus({ preventScroll: true });
    })
  );

  token.addEventListener("input", () =>
    token.value ? showSession("Token manual", "secondary") : showSession("Belum login", "outline")
  );

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const url = path.value;
    const payload = body.getValue();

    if (url.includes(":id")) return showResult("Ganti :id dengan ID asli dulu.");
    // Only the :id part and the query may change, other routes are closed for testing
    if (!new RegExp(`^${route.replace(":id", "[^/?#]+")}(\\?.*)?$`).test(url)) {
      return showResult(`Path harus sesuai route yang dipilih: ${route}`);
    }

    const headers = {};
    if (payload) headers["Content-Type"] = "application/json";
    if (!tokenField.hidden && token.value) {
      headers.Authorization = `Bearer ${token.value.trim().replace(/^Bearer\s+/i, "")}`;
    }

    showResult("Mengirim...");
    try {
      const response = await fetch(url, { method, headers, body: payload || undefined });
      const isJson = response.headers.get("content-type")?.includes("json");
      const data = isJson ? await response.json() : response.statusText;
      showResult(toJson(data), response.status);

      if (data?.data?.token) {
        token.value = data.data.token;
        showSession(`${data.data.username} · ${data.data.role || "tanpa role"}`, "primary");
        // Keep the password off the screen once it is no longer needed
        body.setValue(emptyLogin);
      }
    } catch (error) {
      showResult(`Gagal: ${error.message}`);
    }
  });
});
