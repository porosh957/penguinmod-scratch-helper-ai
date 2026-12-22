chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get({ apiBase: "https://penguinmod-scratch-helper-ai.onrender.com" }, (items) => {
    if (!items.apiBase) chrome.storage.local.set({ apiBase: "https://penguinmod-scratch-helper-ai.onrender.com" });
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "HELPER_AI_REQUEST") return;
  chrome.storage.local.get(
    { apiBase: "https://penguinmod-scratch-helper-ai.onrender.com", apiKey: "" },
    async ({ apiBase, apiKey }) => {
      try {
        const headers = { "Content-Type": "application/json" };
        if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
        const response = await fetch(`${apiBase.replace(/\/$/, "")}/api/assistant`, {
          method: "POST",
          headers,
          body: JSON.stringify(message.payload)
        });
        const data = await response.json();
        sendResponse({ ok: response.ok, data });
      } catch (error) {
        sendResponse({ ok: false, error: String(error) });
      }
    }
  );
  return true;
});
