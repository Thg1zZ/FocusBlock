const DEFAULT_BLOCKED_SITES = [
  "youtube.com",
  "x.com",
  "twitter.com",
  "twitch.tv",
  "shopee.com.br",
  "web.whatsapp.com",
  "mercadolivre.com.br"
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(["blockedSites"], (data) => {
    if (!data.blockedSites) {
      chrome.storage.sync.set({ blockedSites: DEFAULT_BLOCKED_SITES });
    }
  });
});

function isWithinBlockedTime(start, end) {
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();

  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);

  const startTime = startH * 60 + startM;
  const endTime = endH * 60 + endM;

  if (startTime <= endTime) {
    return current >= startTime && current <= endTime;
  } else {
    return current >= startTime || current <= endTime;
  }
}

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId !== 0) return;
  if (details.tabId === -1) return;

  chrome.storage.sync.get(
    ["startTime", "endTime", "enabled", "blockedSites"],
    (data) => {
      if (!data.enabled) return;
      if (!data.startTime || !data.endTime) return;

      if (!isWithinBlockedTime(data.startTime, data.endTime)) return;

      const url = new URL(details.url);
      const sites = data.blockedSites || [];

      if (
        sites.some(
          site =>
            url.hostname === site ||
            url.hostname.endsWith("." + site)
        )
      ) {
        const matchedSite = sites.find(
          site => url.hostname === site || url.hostname.endsWith("." + site)
        );

        chrome.storage.sync.get(["blockStats"], (statsData) => {
          const stats = statsData.blockStats || {};
          stats[matchedSite] = (stats[matchedSite] || 0) + 1;
          chrome.storage.sync.set({ blockStats: stats });
        });

        chrome.tabs.update(details.tabId, {
          url: chrome.runtime.getURL("blocked.html")
        });
      }
    }
  );
});