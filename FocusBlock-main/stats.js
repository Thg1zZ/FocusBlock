const MINS_PER_BLOCK = 15;

const translations = {
  pt: {
    pageSubtitle: "Estatísticas de foco",
    labelTotalBlocks: "Bloqueios",
    labelTimeSaved: "Tempo economizado",
    labelTotalSites: "Sites distintos",
    sectionTitle: "Sites bloqueados com mais frequência",
    emptyIcon: "📊",
    emptyMsg: "Nenhum bloqueio registrado ainda.\nUse a extensão para ver as estatísticas aqui.",
    resetBtn: "🗑 Zerar estatísticas",
    resetConfirm: "Tem certeza que deseja apagar todas as estatísticas?",
    countLabel: (n) => n === 1 ? "1 bloqueio" : `${n} bloqueios`,
  },
  en: {
    pageSubtitle: "Focus statistics",
    labelTotalBlocks: "Blocks",
    labelTimeSaved: "Time saved",
    labelTotalSites: "Distinct sites",
    sectionTitle: "Most frequently blocked sites",
    emptyIcon: "📊",
    emptyMsg: "No blocks recorded yet.\nUse the extension to see statistics here.",
    resetBtn: "🗑 Clear statistics",
    resetConfirm: "Are you sure you want to clear all statistics?",
    countLabel: (n) => n === 1 ? "1 block" : `${n} blocks`,
  },
  es: {
    pageSubtitle: "Estadísticas de enfoque",
    labelTotalBlocks: "Bloqueos",
    labelTimeSaved: "Tiempo ahorrado",
    labelTotalSites: "Sitios distintos",
    sectionTitle: "Sitios bloqueados con más frecuencia",
    emptyIcon: "📊",
    emptyMsg: "Ningún bloqueo registrado aún.\nUsa la extensión para ver estadísticas aquí.",
    resetBtn: "🗑 Borrar estadísticas",
    resetConfirm: "¿Seguro que deseas borrar todas las estadísticas?",
    countLabel: (n) => n === 1 ? "1 bloqueo" : `${n} bloqueos`,
  }
};

function formatTime(minutes) {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function render(stats, lang, dark) {
  if (dark) document.body.classList.add("dark");
  const t = translations[lang] || translations.pt;

  document.getElementById("pageSubtitle").textContent = t.pageSubtitle;
  document.getElementById("labelTotalBlocks").textContent = t.labelTotalBlocks;
  document.getElementById("labelTimeSaved").textContent = t.labelTimeSaved;
  document.getElementById("labelTotalSites").textContent = t.labelTotalSites;
  document.getElementById("sectionTitle").textContent = t.sectionTitle;
  document.getElementById("resetBtn").textContent = t.resetBtn;

  const entries = Object.entries(stats || {});
  const total = entries.reduce((sum, [, n]) => sum + n, 0);
  const timeSaved = total * MINS_PER_BLOCK;

  document.getElementById("totalBlocks").textContent = total;
  document.getElementById("timeSaved").textContent = formatTime(timeSaved);
  document.getElementById("totalSites").textContent = entries.length;

  const container = document.getElementById("sitesList");
  container.innerHTML = "";

  if (entries.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">${t.emptyIcon}</div>
        <div class="empty-msg">${t.emptyMsg.replace("\n", "<br>")}</div>
      </div>`;
    return;
  }

  const sorted = entries.sort((a, b) => b[1] - a[1]);
  const max = sorted[0][1];

  sorted.forEach(([site, count]) => {
    const pct = Math.round((count / max) * 100);
    const row = document.createElement("div");
    row.className = "site-row";
    row.innerHTML = `
      <span class="site-name" title="${site}">${site}</span>
      <div class="bar-wrap"><div class="bar-fill" style="width:${pct}%"></div></div>
      <span class="site-count">${t.countLabel(count)}</span>`;
    container.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.sync.get(["blockStats", "language", "darkMode"], (data) => {
    render(data.blockStats || {}, data.language || "pt", !!data.darkMode);
  });

  document.getElementById("resetBtn").onclick = () => {
    chrome.storage.sync.get(["language"], (data) => {
      const t = translations[data.language || "pt"] || translations.pt;
      if (!confirm(t.resetConfirm)) return;
      chrome.storage.sync.remove("blockStats", () => {
        render({}, data.language || "pt", document.body.classList.contains("dark"));
      });
    });
  };
});
