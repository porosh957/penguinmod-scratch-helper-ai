const apiBaseField = document.getElementById("apiBase");
const apiKeyField = document.getElementById("apiKey");
const status = document.getElementById("status");

chrome.storage.local.get(
  { apiBase: "https://penguinmod-scratch-helper-ai.onrender.com", apiKey: "" },
  settings => {
    apiBaseField.value = settings.apiBase;
    apiKeyField.value = settings.apiKey;
  }
);

document.getElementById("save").addEventListener("click", () => {
  const apiBase = apiBaseField.value.trim().replace(/\/$/, "");
  const apiKey = apiKeyField.value.trim();

  let parsed;
  try { parsed = new URL(apiBase); }
  catch { status.textContent = "Enter a valid backend URL."; return; }

  const localDev = parsed.protocol === "http:" &&
    (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost");
  if (parsed.protocol !== "https:" && !localDev) {
    status.textContent = "Use HTTPS, or localhost for development.";
    return;
  }
  if (!apiKey) {
    status.textContent = "Enter your API key.";
    return;
  }

  chrome.storage.local.set({ apiBase, apiKey }, () => {
    status.textContent = "Settings saved on this browser.";
  });
});
