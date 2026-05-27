const siteList = document.getElementById("siteList");
let currentLang = "pt";

const i18n = {
  pt: {
    headerSub: "Bloqueador de Distrações",
    lockMsg: "Protegido por senha",
    lockHint: "Digite sua senha para acessar as configurações",
    unlockPlaceholder: "Digite sua senha",
    unlockBtn: "Desbloquear",
    statusTitle: "⚡ Status",
    statusOn: "Bloqueador ativado",
    statusOff: "Bloqueador desativado",
    timeTitle: "🕐 Horário de bloqueio",
    labelStart: "Início",
    labelEnd: "Fim",
    sitesTitle: "🌐 Sites bloqueados",
    siteInputPlaceholder: "ex: instagram.com",
    addSiteBtn: "+ Adicionar",
    saveBtn: "💾 Salvar configurações",
    setPwTitle: "🔑 Definir senha de proteção",
    setPwDesc: "Proteja as configurações com uma senha.",
    newPwPlaceholder: "Nova senha",
    confirmPwPlaceholder: "Confirmar senha",
    setPwBtn: "Definir senha",
    changePwTitle: "🔑 Gerenciar senha",
    newPw2Placeholder: "Nova senha",
    confirmPw2Placeholder: "Confirmar nova senha",
    changePwBtn: "Alterar senha",
    removePwBtn: "Remover senha",
    errEnterPw: "❌ Digite a senha",
    errWrongPw: "❌ Senha incorreta",
    errInvalidUrl: "❌ URL inválida",
    warnAlreadyExists: "⚠️ Já existe",
    okAdded: "✅ Adicionado",
    saved: "Salvo!",
    errEnterNewPw: "❌ Digite uma senha",
    errPwMismatch: "❌ As senhas não coincidem",
    okPwSet: "✅ Senha definida!",
    okPwChanged: "✅ Senha alterada!",
    removePwConfirm: "Tem certeza que deseja remover a senha?",
    okPwRemoved: "✅ Senha removida!",
    themeDark: "Modo escuro",
    themeLight: "Modo claro",
    removeSiteTitle: "Remover",
    statsBtn: "📊 Ver estatísticas",
  },
  en: {
    headerSub: "Distraction Blocker",
    lockMsg: "Password protected",
    lockHint: "Enter your password to access settings",
    unlockPlaceholder: "Enter your password",
    unlockBtn: "Unlock",
    statusTitle: "⚡ Status",
    statusOn: "Blocker enabled",
    statusOff: "Blocker disabled",
    timeTitle: "🕐 Block schedule",
    labelStart: "Start",
    labelEnd: "End",
    sitesTitle: "🌐 Blocked sites",
    siteInputPlaceholder: "e.g.: instagram.com",
    addSiteBtn: "+ Add",
    saveBtn: "💾 Save settings",
    setPwTitle: "🔑 Set protection password",
    setPwDesc: "Protect your settings with a password.",
    newPwPlaceholder: "New password",
    confirmPwPlaceholder: "Confirm password",
    setPwBtn: "Set password",
    changePwTitle: "🔑 Manage password",
    newPw2Placeholder: "New password",
    confirmPw2Placeholder: "Confirm new password",
    changePwBtn: "Change password",
    removePwBtn: "Remove password",
    errEnterPw: "❌ Enter your password",
    errWrongPw: "❌ Wrong password",
    errInvalidUrl: "❌ Invalid URL",
    warnAlreadyExists: "⚠️ Already exists",
    okAdded: "✅ Added",
    saved: "Saved!",
    errEnterNewPw: "❌ Enter a password",
    errPwMismatch: "❌ Passwords don't match",
    okPwSet: "✅ Password set!",
    okPwChanged: "✅ Password changed!",
    removePwConfirm: "Are you sure you want to remove the password?",
    okPwRemoved: "✅ Password removed!",
    themeDark: "Dark mode",
    themeLight: "Light mode",
    removeSiteTitle: "Remove",
    statsBtn: "📊 View statistics",
  },
  es: {
    headerSub: "Bloqueador de Distracciones",
    lockMsg: "Protegido por contraseña",
    lockHint: "Ingresa tu contraseña para acceder a la configuración",
    unlockPlaceholder: "Ingresa tu contraseña",
    unlockBtn: "Desbloquear",
    statusTitle: "⚡ Estado",
    statusOn: "Bloqueador activado",
    statusOff: "Bloqueador desactivado",
    timeTitle: "🕐 Horario de bloqueo",
    labelStart: "Inicio",
    labelEnd: "Fin",
    sitesTitle: "🌐 Sitios bloqueados",
    siteInputPlaceholder: "ej: instagram.com",
    addSiteBtn: "+ Agregar",
    saveBtn: "💾 Guardar configuración",
    setPwTitle: "🔑 Definir contraseña de protección",
    setPwDesc: "Protege la configuración con una contraseña.",
    newPwPlaceholder: "Nueva contraseña",
    confirmPwPlaceholder: "Confirmar contraseña",
    setPwBtn: "Definir contraseña",
    changePwTitle: "🔑 Gestionar contraseña",
    newPw2Placeholder: "Nueva contraseña",
    confirmPw2Placeholder: "Confirmar nueva contraseña",
    changePwBtn: "Cambiar contraseña",
    removePwBtn: "Eliminar contraseña",
    errEnterPw: "❌ Ingresa la contraseña",
    errWrongPw: "❌ Contraseña incorrecta",
    errInvalidUrl: "❌ URL inválida",
    warnAlreadyExists: "⚠️ Ya existe",
    okAdded: "✅ Agregado",
    saved: "¡Guardado!",
    errEnterNewPw: "❌ Ingresa una contraseña",
    errPwMismatch: "❌ Las contraseñas no coinciden",
    okPwSet: "✅ ¡Contraseña definida!",
    okPwChanged: "✅ ¡Contraseña cambiada!",
    removePwConfirm: "¿Estás seguro de que deseas eliminar la contraseña?",
    okPwRemoved: "✅ ¡Contraseña eliminada!",
    themeDark: "Modo oscuro",
    themeLight: "Modo claro",
    removeSiteTitle: "Eliminar",
    statsBtn: "📊 Ver estadísticas",
  }
};

function applyLanguage(lang) {
  const t = i18n[lang] || i18n.pt;
  currentLang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  const enabled = document.getElementById("enabled").checked;
  const statusLabel = document.getElementById("statusLabel");
  if (statusLabel) {
    statusLabel.textContent = enabled ? t.statusOn : t.statusOff;
    statusLabel.style.color = enabled ? "#43A047" : "#7a8fa6";
  }

  const isDark = document.body.classList.contains("dark");
  themeToggleBtn.title = isDark ? t.themeLight : t.themeDark;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("lang-active", btn.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang);
    chrome.storage.sync.set({ language: btn.dataset.lang });
  });
});

const themeToggleBtn = document.getElementById("themeToggle");

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeToggleBtn.textContent = dark ? "☀️" : "🌙";
  const t = i18n[currentLang] || i18n.pt;
  themeToggleBtn.title = dark ? t.themeLight : t.themeDark;
}

themeToggleBtn.onclick = () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  const t = i18n[currentLang] || i18n.pt;
  themeToggleBtn.title = isDark ? t.themeLight : t.themeDark;
  chrome.storage.sync.set({ darkMode: isDark });
};

async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

function normalizeUrl(input) {
  try {
    if (!input.startsWith("http")) {
      input = "https://" + input;
    }
    const url = new URL(input);
    return url.hostname.replace("www.", "");
  } catch {
    return null;
  }
}

function renderSites(sites) {
  siteList.innerHTML = "";
  const t = i18n[currentLang] || i18n.pt;
  sites.forEach((site, index) => {
    const li = document.createElement("li");
    li.textContent = site;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.title = t.removeSiteTitle;
    removeBtn.onclick = () => {
      sites.splice(index, 1);
      chrome.storage.sync.set({ blockedSites: sites }, loadData);
    };
    li.appendChild(removeBtn);
    siteList.appendChild(li);
  });
}

function loadData() {
  chrome.storage.sync.get(
    ["startTime", "endTime", "enabled", "blockedSites"],
    (data) => {
      document.getElementById("start").value = data.startTime || "";
      document.getElementById("end").value = data.endTime || "";
      const enabled = data.enabled || false;
      document.getElementById("enabled").checked = enabled;
      const statusLabel = document.getElementById("statusLabel");
      if (statusLabel) {
        statusLabel.textContent = enabled ? "Bloqueador ativado" : "Bloqueador desativado";
        statusLabel.style.color = enabled ? "#43A047" : "#7a8fa6";
      }
      renderSites(data.blockedSites || []);
    }
  );
}

function showMainContent(hasPassword) {
  document.getElementById("lockScreen").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
  document.getElementById("setPasswordSection").style.display = hasPassword ? "none" : "block";
  document.getElementById("changePasswordSection").style.display = hasPassword ? "block" : "none";
  loadData();
}

function showLockScreen() {
  document.getElementById("lockScreen").style.display = "block";
  document.getElementById("mainContent").style.display = "none";
}

chrome.storage.sync.get(["darkMode", "language", "passwordHash"], (data) => {
  applyTheme(!!data.darkMode);
  applyLanguage(data.language || "pt");
  if (data.passwordHash) {
    showLockScreen();
  } else {
    showMainContent(false);
  }
});

document.getElementById("unlockBtn").onclick = async () => {
  const input = document.getElementById("unlockInput").value;
  const feedback = document.getElementById("lockFeedback");
  const t = i18n[currentLang] || i18n.pt;

  if (!input) {
    feedback.textContent = t.errEnterPw;
    feedback.style.color = "red";
    return;
  }

  const hash = await hashPassword(input);
  chrome.storage.sync.get(["passwordHash"], (data) => {
    if (hash === data.passwordHash) {
      document.getElementById("unlockInput").value = "";
      feedback.textContent = "";
      showMainContent(true);
    } else {
      feedback.textContent = t.errWrongPw;
      feedback.style.color = "red";
    }
  });
};

document.getElementById("enabled").addEventListener("change", (e) => {
  const t = i18n[currentLang] || i18n.pt;
  const statusLabel = document.getElementById("statusLabel");
  if (statusLabel) {
    statusLabel.textContent = e.target.checked ? t.statusOn : t.statusOff;
    statusLabel.style.color = e.target.checked ? "#43A047" : "#7a8fa6";
  }
});

document.getElementById("addSite").onclick = () => {
  const inputEl = document.getElementById("siteInput");
  const feedback = document.getElementById("feedback");
  const t = i18n[currentLang] || i18n.pt;
  const rawInput = inputEl.value.trim();
  const normalized = normalizeUrl(rawInput);

  if (!normalized) {
    feedback.textContent = t.errInvalidUrl;
    feedback.style.color = "red";
    return;
  }

  chrome.storage.sync.get(["blockedSites"], (data) => {
    const sites = data.blockedSites || [];
    if (sites.includes(normalized)) {
      feedback.textContent = t.warnAlreadyExists;
      feedback.style.color = "orange";
      return;
    }
    sites.push(normalized);
    chrome.storage.sync.set({ blockedSites: sites }, () => {
      feedback.textContent = t.okAdded;
      feedback.style.color = "green";
      loadData();
    });
  });

  inputEl.value = "";
};

document.getElementById("save").onclick = () => {
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;
  const enabled = document.getElementById("enabled").checked;
  const t = i18n[currentLang] || i18n.pt;
  chrome.storage.sync.set({ startTime: start, endTime: end, enabled }, () => {
    alert(t.saved);
  });
};

document.getElementById("setPasswordBtn").onclick = async () => {
  const newPw = document.getElementById("newPassword").value;
  const confirmPw = document.getElementById("confirmPassword").value;
  const feedback = document.getElementById("passwordFeedback");
  const t = i18n[currentLang] || i18n.pt;

  if (!newPw) {
    feedback.textContent = t.errEnterNewPw;
    feedback.style.color = "red";
    return;
  }
  if (newPw !== confirmPw) {
    feedback.textContent = t.errPwMismatch;
    feedback.style.color = "red";
    return;
  }

  const hash = await hashPassword(newPw);
  chrome.storage.sync.set({ passwordHash: hash }, () => {
    feedback.textContent = t.okPwSet;
    feedback.style.color = "green";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
    document.getElementById("setPasswordSection").style.display = "none";
    document.getElementById("changePasswordSection").style.display = "block";
  });
};

document.getElementById("changePasswordBtn").onclick = async () => {
  const newPw = document.getElementById("newPassword2").value;
  const confirmPw = document.getElementById("confirmPassword2").value;
  const feedback = document.getElementById("passwordFeedback2");
  const t = i18n[currentLang] || i18n.pt;

  if (!newPw) {
    feedback.textContent = t.errEnterNewPw;
    feedback.style.color = "red";
    return;
  }
  if (newPw !== confirmPw) {
    feedback.textContent = t.errPwMismatch;
    feedback.style.color = "red";
    return;
  }

  const hash = await hashPassword(newPw);
  chrome.storage.sync.set({ passwordHash: hash }, () => {
    feedback.textContent = t.okPwChanged;
    feedback.style.color = "green";
    document.getElementById("newPassword2").value = "";
    document.getElementById("confirmPassword2").value = "";
  });
};

document.getElementById("removePasswordBtn").onclick = () => {
  const feedback = document.getElementById("passwordFeedback2");
  const t = i18n[currentLang] || i18n.pt;
  if (!confirm(t.removePwConfirm)) return;
  chrome.storage.sync.remove("passwordHash", () => {
    feedback.textContent = t.okPwRemoved;
    feedback.style.color = "green";
    document.getElementById("changePasswordSection").style.display = "none";
    document.getElementById("setPasswordSection").style.display = "block";
  });
};

document.getElementById("statsBtn").onclick = () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("stats.html") });
};