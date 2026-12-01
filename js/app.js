/* RUMITRACK — application front-end and localStorage demo data. */
(function () {
  "use strict";

  const STORE_KEY = "rumitrack-data-v1";
  const SESSION_KEY = "rumitrack-session-v1";
  const EVENT_TYPES = ["Naissance", "Vaccination", "Maladie", "Traitement", "Déparasitage", "Pesée", "Vente", "Décès", "Disparition"];
  const today = new Date();
  const isoDate = (date) => {
    const d = date || new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const dateAgo = (days) => { const d = new Date(); d.setDate(d.getDate() - days); return isoDate(d); };
  const makeId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const money = (amount) => `${Math.round(Number(amount) || 0).toLocaleString("fr-FR")} FCFA`;
  const getAge = (birth) => {
    if (!birth) return "Âge inconnu";
    const months = Math.max(0, Math.floor((Date.now() - new Date(`${birth}T00:00:00`)) / 2629800000));
    return months < 12 ? `${months} mois` : `${Math.floor(months / 12)} an${months >= 24 ? "s" : ""}`;
  };
  const monthDate = (monthOffset) => {
    const d = new Date(); d.setMonth(d.getMonth() + monthOffset); d.setDate(12); return isoDate(d);
  };
  const initialData = () => ({
    animals: [
      { id: "RT-001", identifier: "BO-4521", species: "Bovin", breed: "Borgou", sex: "Femelle", birth: "2021-04-15", status: "Vivant", herd: "troupeau-nord", owner: "Exploitation DAGBETO", photo: "🐄", weight: 312 },
      { id: "RT-002", identifier: "BO-4522", species: "Bovin", breed: "Borgou", sex: "Mâle", birth: "2020-09-10", status: "Vivant", herd: "troupeau-nord", owner: "Exploitation DAGBETO", photo: "🐂", weight: 386 },
      { id: "RT-003", identifier: "BO-4523", species: "Bovin", breed: "Lagunaire", sex: "Femelle", birth: "2022-01-21", status: "Vivant", herd: "troupeau-sud", owner: "Exploitation DAGBETO", photo: "🐄", weight: 248 },
      { id: "RT-004", identifier: "BO-4524", species: "Bovin", breed: "Borgou", sex: "Femelle", birth: "2023-02-02", status: "Vivant", herd: "troupeau-nord", owner: "Exploitation DAGBETO", photo: "🐄", weight: 194 },
      { id: "RT-005", identifier: "BO-4525", species: "Bovin", breed: "Azawak", sex: "Mâle", birth: "2021-07-12", status: "Vivant", herd: "troupeau-est", owner: "Exploitation DAGBETO", photo: "🐂", weight: 341 },
      { id: "RT-006", identifier: "OV-1181", species: "Ovin", breed: "Djallonké", sex: "Femelle", birth: "2022-10-25", status: "Vivant", herd: "troupeau-sud", owner: "Exploitation DAGBETO", photo: "🐑", weight: 38 },
      { id: "RT-007", identifier: "OV-1182", species: "Ovin", breed: "Djallonké", sex: "Mâle", birth: "2021-11-18", status: "Vivant", herd: "troupeau-sud", owner: "Exploitation DAGBETO", photo: "🐑", weight: 45 },
      { id: "RT-008", identifier: "OV-1183", species: "Ovin", breed: "Mouton du Sahel", sex: "Femelle", birth: "2023-03-08", status: "Vivant", herd: "troupeau-est", owner: "Exploitation DAGBETO", photo: "🐑", weight: 31 },
      { id: "RT-009", identifier: "OV-1184", species: "Ovin", breed: "Djallonké", sex: "Femelle", birth: "2022-06-14", status: "Vivant", herd: "troupeau-est", owner: "Exploitation DAGBETO", photo: "🐑", weight: 36 },
      { id: "RT-010", identifier: "CA-0761", species: "Caprin", breed: "Chèvre naine", sex: "Femelle", birth: "2022-08-03", status: "Vivant", herd: "troupeau-est", owner: "Exploitation DAGBETO", photo: "🐐", weight: 29 },
      { id: "RT-011", identifier: "CA-0762", species: "Caprin", breed: "Chèvre rousse de Maradi", sex: "Femelle", birth: "2021-12-17", status: "Vivant", herd: "troupeau-sud", owner: "Exploitation DAGBETO", photo: "🐐", weight: 34 },
      { id: "RT-012", identifier: "CA-0763", species: "Caprin", breed: "Chèvre naine", sex: "Mâle", birth: "2023-05-01", status: "Vivant", herd: "troupeau-nord", owner: "Exploitation DAGBETO", photo: "🐐", weight: 23 }
    ],
    herds: [
      { id: "troupeau-nord", name: "Troupeau Nord", location: "Kandi, Alibori", shepherdId: "berger-1" },
      { id: "troupeau-sud", name: "Troupeau Sud", location: "Parakou, Borgou", shepherdId: "berger-2" },
      { id: "troupeau-est", name: "Troupeau Est", location: "Nikki, Borgou", shepherdId: "berger-3" }
    ],
    shepherds: [
      { id: "berger-1", name: "Moussa Saka", phone: "+229 96 24 18 70", herdId: "troupeau-nord" },
      { id: "berger-2", name: "Bio Tchibozo", phone: "+229 97 31 52 08", herdId: "troupeau-sud" },
      { id: "berger-3", name: "Issa Karimou", phone: "+229 66 40 27 15", herdId: "troupeau-est" }
    ],
    events: [
      { id: "evt-1", animalId: "RT-001", type: "Naissance", date: "2021-04-15", time: "06:20", description: "Naissance au troupeau Nord. Veau en bonne santé.", responsible: "Moussa Saka", photo: "📷" },
      { id: "evt-2", animalId: "RT-001", type: "Vaccination", date: dateAgo(18), time: "09:15", description: "Vaccination contre la PPCB — prochaine dose à contrôler.", responsible: "Dr. A. Bio", photo: "📷", reminder: dateAgo(-12) },
      { id: "evt-3", animalId: "RT-001", type: "Déparasitage", date: dateAgo(42), time: "08:40", description: "Déparasitage préventif, traitement oral.", responsible: "Moussa Saka", photo: "" },
      { id: "evt-4", animalId: "RT-001", type: "Pesée", date: dateAgo(70), time: "07:50", description: "Poids enregistré : 312 kg.", responsible: "Bio Tchibozo", photo: "📷", value: 312 },
      { id: "evt-5", animalId: "RT-001", type: "Traitement", date: dateAgo(115), time: "10:00", description: "Traitement antiparasitaire prescrit après consultation.", responsible: "Dr. A. Bio", photo: "" },
      { id: "evt-6", animalId: "RT-006", type: "Vaccination", date: dateAgo(5), time: "08:30", description: "Rappel annuel de vaccination.", responsible: "Dr. A. Bio", photo: "📷", reminder: dateAgo(-8) },
      { id: "evt-7", animalId: "RT-003", type: "Mise bas", date: dateAgo(2), time: "04:45", description: "Mise bas sans complication, mère et petit en forme.", responsible: "Moussa Saka", photo: "📷" },
      { id: "evt-8", animalId: "RT-011", type: "Maladie", date: dateAgo(1), time: "11:20", description: "Baisse d'appétit signalée, suivi vétérinaire à prévoir.", responsible: "Issa Karimou", photo: "" },
      { id: "evt-9", animalId: "RT-002", type: "Saillie", date: dateAgo(9), time: "07:35", description: "Saillie observée au pâturage.", responsible: "Bio Tchibozo", photo: "" }
    ],
    reports: [],
    transactions: [
      { id: "fin-1", type: "Dépense", date: dateAgo(2), category: "Alimentation", amount: 85000, description: "Complément alimentaire et tourteaux" },
      { id: "fin-2", type: "Dépense", date: dateAgo(8), category: "Santé", amount: 45000, description: "Vaccins et produits vétérinaires" },
      { id: "fin-3", type: "Recette", date: dateAgo(5), category: "Vente d'animal", amount: 280000, description: "Vente d'un mouton adulte" },
      { id: "fin-4", type: "Recette", date: dateAgo(13), category: "Vente de lait", amount: 64000, description: "Collecte laitière" },
      { id: "fin-5", type: "Dépense", date: dateAgo(17), category: "Transport", amount: 25000, description: "Transport au marché de Kandi" }
    ]
  });

  let state;
  let needsInitialSave = false;
  try {
    const stored = localStorage.getItem(STORE_KEY);
    state = stored ? { ...initialData(), ...JSON.parse(stored) } : initialData();
    needsInitialSave = !stored;
    if (!Array.isArray(state.animals) || !Array.isArray(state.events)) throw new Error("Données enregistrées invalides.");
  } catch (error) {
    console.error("Impossible de charger les données RUMITRACK :", error);
    state = initialData();
    needsInitialSave = true;
  }
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error("Impossible d'enregistrer les données RUMITRACK :", error);
      toast("Enregistrement impossible. Vérifiez l'espace disponible de votre navigateur.", true);
      return false;
    }
  }
  if (needsInitialSave) saveState();

  const page = document.body.dataset.page;
  const publicPages = ["landing", "login"];
  let userSession = null;
  try {
    userSession = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (userSession && !["owner", "shepherd", "admin"].includes(userSession.role)) {
      localStorage.removeItem(SESSION_KEY);
      userSession = null;
    }
  } catch (error) {
    console.error("Impossible de lire la session RUMITRACK :", error);
    try { localStorage.removeItem(SESSION_KEY); }
    catch (removeError) { console.error("Impossible d'effacer la session RUMITRACK invalide :", removeError); }
  }
  if (page === "login") {
    renderLogin();
    return;
  }
  if (!publicPages.includes(page) && !userSession) {
    location.replace(`login.html?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search + location.hash)}`);
    return;
  }
  if (page === "finances" && userSession && userSession.role === "shepherd") {
    location.replace("dashboard.html");
    return;
  }
  const isShepherd = Boolean(userSession && userSession.role === "shepherd");
  const isManager = Boolean(userSession && ["owner", "admin"].includes(userSession.role));
  const animalById = (id) => state.animals.find((animal) => animal.id === id);
  const herdById = (id) => state.herds.find((herd) => herd.id === id);
  const shepherdById = (id) => state.shepherds.find((shepherd) => shepherd.id === id);
  const visibleHerds = () => isShepherd ? state.herds.filter((herd) => herd.shepherdId === userSession.shepherdId) : state.herds;
  const visibleAnimals = () => isShepherd ? state.animals.filter((animal) => visibleHerds().some((herd) => herd.id === animal.herd)) : state.animals;
  const visibleEvents = () => isShepherd ? state.events.filter((event) => visibleAnimals().some((animal) => animal.id === event.animalId)) : state.events;
  const visibleTransactions = () => isShepherd ? [] : state.transactions;
  const activeAnimals = () => visibleAnimals().filter((animal) => animal.status === "Vivant");
  const pageTitles = { dashboard: "Tableau de bord", animals: "Animaux", animal: "Fiche animal", herds: "Troupeaux", shepherds: "Bergers", finances: "Finances" };
  const links = [
    ["dashboard.html", "⌂", "Tableau de bord", "dashboard"],
    ["animaux.html", "♧", "Animaux", "animals"],
    ["troupeaux.html", "◉", "Troupeaux", "herds"],
    ["bergers.html", "♙", "Bergers", "shepherds"],
    ["dashboard.html#alerts", "✚", "Santé", "health"],
    ["fiche-animal.html?id=RT-001#reproduction", "♡", "Reproduction", "reproduction"],
    ["finances.html", "₣", "Finances", "finances"],
    ["bergers.html#reports", "▤", "Rapports", "reports"],
    ["dashboard.html#settings", "⚙", "Paramètres", "settings"]
  ];

  function sharedHeader() {
    const navigation = [
      ["index.html", "Accueil"],
      ["dashboard.html", "Dashboard"],
      ["animaux.html", "Animaux"],
      ["troupeaux.html", "Troupeaux"],
      ["bergers.html", "Bergers"],
      ["finances.html", "Finances"]
    ];
    const nav = navigation.map(([href, label]) => `<a href="${href}">${label}</a>`).join("");
    return `<header class="site-header app-site-header"><a class="brand app-brand" href="index.html"><span class="brand-mark">R</span><span class="app-brand-copy"><strong>RUMITRACK</strong><small>Gestion d'élevage - Bénin</small></span></a><button class="app-menu-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false">☰</button><nav class="app-nav" aria-label="Navigation principale">${nav}<button type="button" class="app-nav-logout" data-action="logout">Déconnexion</button></nav></header>`;
  }

  function sharedFooter() {
    return `<footer class="site-footer app-site-footer">© 2026 RUMITRACK - Gestion d'élevage - Tous droits réservés</footer>`;
  }

  function shell(content) {
    const availableLinks = isShepherd ? links.filter(([, , , key]) => ["dashboard", "animals", "herds", "reports"].includes(key)) : links;
    if (isShepherd) {
      const firstAnimal = visibleAnimals()[0];
      if (firstAnimal) availableLinks.push([`fiche-animal.html?id=${encodeURIComponent(firstAnimal.id)}#reproduction`, "♡", "Reproduction", "reproduction"]);
    }
    const nav = availableLinks.map(([href, icon, label, key]) => `<a class="side-link ${(page === key || (page === "animal" && key === "animals")) ? "active" : ""}" href="${href}"><span class="side-icon">${icon}</span>${label}</a>`).join("");
    const bottomLinks = isShepherd ? [["dashboard.html", "⌂", "Accueil", "dashboard"], ["animaux.html", "♧", "Animaux", "animals"], ["troupeaux.html", "◉", "Troupeaux", "herds"], ["bergers.html#reports", "▤", "Rapports", "reports"]] : [["dashboard.html", "⌂", "Accueil", "dashboard"], ["animaux.html", "♧", "Animaux", "animals"], ["troupeaux.html", "◉", "Troupeaux", "herds"], ["bergers.html", "♙", "Bergers", "shepherds"], ["finances.html", "₣", "Finances", "finances"]];
    const bottom = bottomLinks.map(([href, icon, label, key]) => `<a class="${page === key || (page === "animal" && key === "animals") ? "active" : ""}" href="${href}"><span>${icon}</span>${label}</a>`).join("");
    const displayName = isShepherd ? (shepherdById(userSession.shepherdId) || {}).name || userSession.name : userSession ? userSession.name : "Koffi Dossou";
    const displayRole = userSession && userSession.role === "shepherd" ? "Berger" : userSession && userSession.role === "admin" ? "Admin" : "Propriétaire";
    const initials = displayName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
    document.getElementById("app").innerHTML = `<div class="site-app-shell">${sharedHeader()}<div class="app-layout">
      <button class="sidebar-scrim" type="button" aria-label="Fermer le menu"></button>
      <aside class="sidebar"><a class="brand" href="index.html"><span class="brand-mark">R</span><span>RUMI<span class="brand-light">TRACK</span></span></a>
        <div class="nav-caption">MENU PRINCIPAL</div><nav class="side-nav" aria-label="Navigation de l'application">${nav}</nav>
        <div class="sidebar-bottom"><div class="sidebar-help" id="settings"><strong>Besoin d'aide ?</strong><p>Notre équipe est là pour vous accompagner.</p><a href="mailto:contact@rumitrack.bj">Contacter l'assistance →</a></div><button class="app-button secondary logout-button" type="button" data-action="logout">Déconnexion</button></div>
      </aside>
      <div class="app-main"><header class="topbar"><div class="topbar-left"><button class="sidebar-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false">☰</button><div class="crumb">Application&nbsp; / &nbsp;<strong>${pageTitles[page] || "RUMITRACK"}</strong></div><label class="global-search"><input type="search" id="global-search" placeholder="Rechercher un animal, une race..." aria-label="Rechercher un animal"></label></div>
        <div class="topbar-right"><button class="notification-button" id="notifications" aria-label="Afficher les alertes">♧<i></i></button>${isShepherd ? "" : `<div class="farm-select"><small>EXPLOITATION</small><strong>DAGBETO ▾</strong></div>`}<button class="profile-button" id="profile-menu" aria-label="Profil de ${escapeHtml(displayName)}"><span class="profile-avatar">${escapeHtml(initials)}</span><span class="profile-copy"><strong>${escapeHtml(displayName)}</strong><small>${displayRole}</small></span></button></div></header>
        <main class="page-content">${content}</main></div>
      <nav class="mobile-bottom-nav" aria-label="Navigation mobile">${bottom}</nav>
    </div>${sharedFooter()}</div><div id="modal-root"></div><div id="toast-root" aria-live="polite"></div>`;
    const appMenuToggle = document.querySelector(".app-menu-toggle");
    const appNav = document.querySelector(".app-nav");
    appMenuToggle.addEventListener("click", () => {
      const isOpen = appNav.classList.toggle("open");
      appMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    appNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      appNav.classList.remove("open");
      appMenuToggle.setAttribute("aria-expanded", "false");
    }));
    const sidebar = document.querySelector(".sidebar");
    const toggle = document.querySelector(".sidebar-toggle");
    const scrim = document.querySelector(".sidebar-scrim");
    const closeSidebar = () => { sidebar.classList.remove("open"); scrim.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      scrim.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    scrim.addEventListener("click", closeSidebar);
    sidebar.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeSidebar));
    document.querySelectorAll("[data-action='logout']").forEach((logoutButton) => logoutButton.addEventListener("click", logout));
    const search = document.getElementById("global-search");
    if (search) search.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && search.value.trim()) location.href = `animaux.html?q=${encodeURIComponent(search.value.trim())}`;
    });
    document.getElementById("notifications").addEventListener("click", () => { location.href = "dashboard.html#alerts"; });
    document.getElementById("profile-menu").addEventListener("click", () => toast(`${displayName} — session ${displayRole.toLocaleLowerCase("fr")}.`));
  }

  function renderLogin() {
    const root = document.getElementById("app");
    if (userSession) {
      location.replace("dashboard.html");
      return;
    }
    root.innerHTML = `<div class="site-app-shell">${sharedHeader()}<main class="login-page"><section class="login-card" aria-labelledby="login-title"><a class="brand login-brand" href="index.html"><span class="brand-mark">R</span><span class="app-brand-copy"><strong>RUMITRACK</strong><small>Gestion d'élevage - Bénin</small></span></a><span class="eyebrow">ESPACE ÉLEVAGE</span><h1 id="login-title">Connectez-vous à votre compte</h1><p class="login-intro">Accédez à votre espace de suivi RUMITRACK.</p><form id="login-form"><div class="form-field"><label for="login-role">Rôle</label><select id="login-role" name="role" required><option value="owner">Propriétaire</option><option value="shepherd">Berger</option><option value="admin">Admin</option></select></div><div class="form-field"><label for="login-email">Adresse e-mail</label><input id="login-email" name="email" type="email" autocomplete="username" required></div><div class="form-field"><label for="login-password">Mot de passe</label><input id="login-password" name="password" type="password" autocomplete="current-password" required></div><p class="login-error" id="login-error" role="alert"></p><button class="app-button login-submit" type="submit">Se connecter</button></form><aside class="demo-credentials"><strong>Compte démo : dagbeto@rumitrack.bj</strong><span>Mot de passe : 1234</span><span>Berger : berger@rumitrack.bj · 1234</span><span>Admin : admin@rumitrack.bj · 1234</span></aside></section></main>${sharedFooter()}</div>`;
    document.querySelector(".app-menu-toggle").addEventListener("click", (event) => {
      const nav = document.querySelector(".app-nav");
      const isOpen = nav.classList.toggle("open");
      event.currentTarget.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll("[data-action='logout']").forEach((logoutButton) => logoutButton.addEventListener("click", logout));
    document.getElementById("login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const role = String(formData.get("role"));
      const email = String(formData.get("email") || "").trim().toLocaleLowerCase("fr");
      const password = String(formData.get("password") || "");
      const accounts = {
        owner: { email: "dagbeto@rumitrack.bj", password: "1234", name: "Koffi Dossou" },
        shepherd: { email: "berger@rumitrack.bj", password: "1234", name: "Moussa Saka", shepherdId: "berger-1" },
        admin: { email: "admin@rumitrack.bj", password: "1234", name: "Admin RUMITRACK" }
      };
      const account = accounts[role];
      if (!account || email !== account.email || password !== account.password) {
        document.getElementById("login-error").textContent = "Rôle, adresse e-mail ou mot de passe incorrect.";
        return;
      }
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ role, email, name: account.name, shepherdId: account.shepherdId || "" }));
      } catch (error) {
        console.error("Impossible d'enregistrer la session RUMITRACK :", error);
        document.getElementById("login-error").textContent = "La session ne peut pas être enregistrée dans ce navigateur.";
        return;
      }
      const next = new URLSearchParams(location.search).get("next");
      const allowedNextPages = ["dashboard.html", "animaux.html", "troupeaux.html", "bergers.html", "finances.html", "fiche-animal.html"];
      const nextPage = next ? next.split(/[?#]/)[0] : "";
      location.replace(allowedNextPages.includes(nextPage) ? next : "dashboard.html");
    });
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
      location.replace("login.html");
    } catch (error) {
      console.error("Impossible de fermer la session RUMITRACK :", error);
      toast("La déconnexion n'a pas pu être effectuée.", true);
    }
  }

  function toast(message, error) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    root.innerHTML = `<div class="toast${error ? " error" : ""}" role="status">${escapeHtml(message)}</div>`;
    window.setTimeout(() => { if (root) root.innerHTML = ""; }, 3400);
  }
  function pageHeading(title, subtitle, action) {
    return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${action ? `<div class="heading-actions">${action}</div>` : ""}</div>`;
  }
  function button(label, action, secondary) {
    return `<button type="button" class="app-button${secondary ? " secondary" : ""}" data-action="${action}">${label}</button>`;
  }
  function statusPill(status) {
    const cls = ["Vivant", "Enregistré"].includes(status) ? "" : ["Vendu", "Non applicable"].includes(status) ? " neutral" : ["Disparu", "À suivre"].includes(status) ? " warning" : " danger";
    return `<span class="status-pill${cls}">${escapeHtml(status)}</span>`;
  }
  function monthTransactions(type, date) {
    return state.transactions.filter((item) => item.type === type && (!date || (item.date || "").slice(0, 7) === date));
  }
  function sumItems(items) { return items.reduce((total, item) => total + Number(item.amount || 0), 0); }
  function animalLabel(animal) { return animal ? `${animal.id} / ${animal.identifier}` : "Animal inconnu"; }
  function herdCount(herd) { return state.animals.filter((animal) => animal.herd === herd.id && animal.status === "Vivant").length; }
  function shepherdName(id) { return (shepherdById(id) || {}).name || "Non assigné"; }

  function renderDashboard() {
    const living = activeAnimals();
    const events = visibleEvents();
    const thisMonth = isoDate().slice(0, 7);
    const born = events.filter((event) => event.type === "Naissance" && (event.date || "").slice(0, 7) === thisMonth).length;
    const sickIds = new Set(events.filter((event) => event.type === "Maladie" && !events.some((later) => later.animalId === event.animalId && later.type === "Guérison" && later.date >= event.date)).map((event) => event.animalId));
    const incomes = isManager ? sumItems(monthTransactions("Recette", thisMonth)) : 0;
    const expenses = isManager ? sumItems(monthTransactions("Dépense", thisMonth)) : 0;
    const kpis = [
      ["Total Animaux", living.length, "♧", "Cheptel actuellement vivant", ""],
      ["Bovins", living.filter((animal) => animal.species === "Bovin").length, "🐄", "Animaux recensés", ""],
      ["Ovins", living.filter((animal) => animal.species === "Ovin").length, "🐑", "Animaux recensés", "amber"],
      ["Caprins", living.filter((animal) => animal.species === "Caprin").length, "🐐", "Animaux recensés", "blue"],
      ["Naissances ce mois", born, "♡", "Nouvelles naissances", "amber"],
      ["Animaux malades", sickIds.size, "✚", "À surveiller", "red"],
      ...(isManager ? [["Dépenses du mois", money(expenses), "↘", "Toutes catégories", "red"], ["Recettes du mois", money(incomes), "↗", "Toutes catégories", ""]] : [])
    ];
    const kpiHtml = kpis.map(([label, value, icon, note, color]) => `<article class="kpi-card"><div class="kpi-top">${label}<span class="kpi-icon ${color}">${icon}</span></div><div class="kpi-value">${value}</div><div class="kpi-note">${note}</div></article>`).join("");
    const sortedEvents = events.slice().sort((a, b) => `${b.date}${b.time || ""}`.localeCompare(`${a.date}${a.time || ""}`)).slice(0, 5);
    const eventRows = sortedEvents.map((event) => {
      const animal = animalById(event.animalId);
      const kind = ["Maladie", "Traitement", "Vaccination", "Déparasitage"].includes(event.type) ? "health" : event.type === "Naissance" || event.type === "Mise bas" ? "birth" : "";
      return `<tr><td>${formatDate(event.date)}</td><td>${escapeHtml(animal ? animal.id : "—")}<br><small>${escapeHtml(animal ? animal.identifier : "")}</small></td><td><span class="event-kind ${kind}"><i></i>${escapeHtml(event.type)}</span></td><td>${escapeHtml(event.responsible || "—")}</td><td>${statusPill(event.type === "Maladie" ? "À suivre" : "Enregistré")}</td></tr>`;
    }).join("");
    const reminders = events.filter((event) => event.reminder).sort((a, b) => a.reminder.localeCompare(b.reminder)).slice(0, 3);
    const alerts = reminders.length ? reminders.map((event) => {
      const animal = animalById(event.animalId);
      return `<article class="alert-card"><span class="alert-symbol">✚</span><div class="alert-copy"><strong>${escapeHtml(event.type)} à faire</strong><p>${escapeHtml(animal ? animal.id : "Animal")} · ${escapeHtml(animal ? animal.species : "")}</p></div><span class="alert-date">${formatDate(event.reminder)}</span></article>`;
    }).join("") : `<article class="alert-card"><span class="alert-symbol">✓</span><div class="alert-copy"><strong>Aucun rappel en attente</strong><p>Ajoutez un rappel à un événement de santé.</p></div></article>`;
    const dashboardActions = isManager ? `${button("+ Ajouter un animal", "add-animal")}${button("Exporter les données en JSON", "export-json", true)}${button("Réinitialiser les données démo", "reset-demo", true)}` : "";
    shell(`${pageHeading(`Bonjour ${escapeHtml(userSession.name.split(" ")[0])} 👋`, "Voici ce qui se passe dans votre exploitation aujourd'hui.", dashboardActions)}
      <section class="kpi-grid">${kpiHtml}</section>
      <section class="dashboard-charts"><article class="panel"><div class="panel-heading"><div><h2>Évolution du troupeau</h2><p>Effectif mensuel de votre cheptel</p></div><select class="period-select" id="chart-period" aria-label="Période du graphique"><option value="6">6 derniers mois</option><option value="12">12 derniers mois</option></select></div><canvas class="chart-canvas" id="herd-chart" aria-label="Graphique de l'évolution du troupeau"></canvas></article>
      <article class="panel"><div class="panel-heading"><div><h2>Répartition par espèce</h2><p>Composition du cheptel vivant</p></div></div><div class="species-chart-area"><div class="donut-chart"><canvas id="species-chart" aria-label="Répartition des animaux par espèce"></canvas><div class="donut-center"><strong>${living.length}</strong><small>animaux</small></div></div><div class="legend" id="species-legend"></div></div></article></section>
      <section class="dashboard-bottom"><article class="panel"><div class="panel-heading"><div><h2>Derniers événements</h2><p>Activité récente sur vos animaux</p></div><a class="text-link" href="fiche-animal.html?id=RT-001">Voir l'historique →</a></div><div class="table-wrap"><table class="data-table"><thead><tr><th>DATE</th><th>ANIMAL</th><th>ÉVÉNEMENT</th><th>RESPONSABLE</th><th>STATUT</th></tr></thead><tbody>${eventRows}</tbody></table></div></article>
      <article class="panel" id="alerts"><div class="panel-heading"><div><h2>Alertes à suivre</h2><p>Rappels santé et reproduction</p></div><span class="status-pill warning">${reminders.length} rappel${reminders.length === 1 ? "" : "s"}</span></div><div class="alert-list">${alerts}<article class="alert-card red-alert"><span class="alert-symbol">♡</span><div class="alert-copy"><strong>Mise bas prévue</strong><p>Suivez les gestations en cours du troupeau.</p></div><a class="alert-date" href="fiche-animal.html?id=RT-002#reproduction">Ouvrir</a></article></div></article></section>`);
    drawDashboardCharts();
    document.getElementById("chart-period").addEventListener("change", drawDashboardCharts);
    document.querySelectorAll("[data-action='add-animal']").forEach((el) => el.addEventListener("click", () => openAnimalForm()));
    const exportButton = document.querySelector("[data-action='export-json']");
    if (exportButton) exportButton.addEventListener("click", exportData);
    const resetButton = document.querySelector("[data-action='reset-demo']");
    if (resetButton) resetButton.addEventListener("click", resetDemoData);
  }

  function drawDashboardCharts() {
    const living = activeAnimals();
    const months = Number(document.getElementById("chart-period").value || 6);
    const points = [];
    for (let offset = months - 1; offset >= 0; offset--) {
      const date = new Date(); date.setDate(1); date.setMonth(date.getMonth() - offset);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const birthCount = visibleEvents().filter((event) => event.type === "Naissance" && event.date.slice(0, 7) === key).length;
      const lossCount = visibleEvents().filter((event) => ["Vente", "Décès", "Disparition"].includes(event.type) && event.date.slice(0, 7) === key).length;
      points.push({ label: date.toLocaleDateString("fr-FR", { month: "short" }), value: Math.max(0, living.length - (months - 1 - offset) * 2 + birthCount - lossCount) });
    }
    const lineCanvas = document.getElementById("herd-chart");
    if (lineCanvas) {
      const width = lineCanvas.clientWidth, height = lineCanvas.clientHeight, ratio = window.devicePixelRatio || 1;
      lineCanvas.width = width * ratio; lineCanvas.height = height * ratio;
      const ctx = lineCanvas.getContext("2d"); ctx.scale(ratio, ratio); ctx.clearRect(0, 0, width, height);
      const pad = { left: 34, right: 10, top: 14, bottom: 27 }, chartW = width - pad.left - pad.right, chartH = height - pad.top - pad.bottom;
      const max = Math.max(10, Math.ceil(Math.max(...points.map((point) => point.value)) / 10) * 10);
      ctx.font = "10px DM Sans, sans-serif"; ctx.textBaseline = "middle";
      for (let i = 0; i <= 4; i++) {
        const y = pad.top + chartH * i / 4;
        ctx.strokeStyle = "#eef1ed"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(width - pad.right, y); ctx.stroke();
        ctx.fillStyle = "#9aa39b"; ctx.textAlign = "right"; ctx.fillText(String(Math.round(max * (4 - i) / 4)), pad.left - 8, y);
      }
      const coords = points.map((point, index) => ({ x: pad.left + chartW * (points.length === 1 ? .5 : index / (points.length - 1)), y: pad.top + chartH * (1 - point.value / max) }));
      if (coords.length) {
        const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom); gradient.addColorStop(0, "rgba(76,175,80,.18)"); gradient.addColorStop(1, "rgba(76,175,80,0)");
        ctx.beginPath(); coords.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)); ctx.lineTo(coords[coords.length - 1].x, height - pad.bottom); ctx.lineTo(coords[0].x, height - pad.bottom); ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
        ctx.beginPath(); coords.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)); ctx.strokeStyle = "#4caf50"; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
        coords.forEach((point, index) => { ctx.beginPath(); ctx.arc(point.x, point.y, 3.5, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = "#4caf50"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#929c94"; ctx.textAlign = "center"; ctx.fillText(points[index].label, point.x, height - 12); });
      }
    }
    const speciesCanvas = document.getElementById("species-chart");
    if (speciesCanvas) {
      const size = speciesCanvas.clientWidth, ratio = window.devicePixelRatio || 1;
      speciesCanvas.width = size * ratio; speciesCanvas.height = size * ratio;
      const ctx = speciesCanvas.getContext("2d"); ctx.scale(ratio, ratio); ctx.clearRect(0, 0, size, size);
      const counts = ["Bovin", "Ovin", "Caprin"].map((species) => living.filter((animal) => animal.species === species).length);
      const colors = ["#347b4a", "#8dbb82", "#e7b554"]; const total = counts.reduce((sum, item) => sum + item, 0) || 1;
      let angle = -Math.PI / 2;
      counts.forEach((count, index) => { const next = angle + (count / total) * Math.PI * 2; ctx.beginPath(); ctx.arc(size / 2, size / 2, size * .39, angle, next); ctx.arc(size / 2, size / 2, size * .25, next, angle, true); ctx.closePath(); ctx.fillStyle = colors[index]; ctx.fill(); angle = next; });
      document.getElementById("species-legend").innerHTML = ["Bovins", "Ovins", "Caprins"].map((label, index) => `<div class="legend-row"><i style="background:${colors[index]}"></i><span>${label}</span><strong>${counts[index]}</strong></div>`).join("");
    }
  }

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
  }
  function animalCard(animal) {
    const art = animal.species === "Ovin" ? "sheep-art" : animal.species === "Caprin" ? "goat-art" : "";
    return `<article class="animal-card"><div class="animal-art ${art}"><span class="animal-id">${escapeHtml(animal.id)} · ${escapeHtml(animal.identifier)}</span>${statusPill(animal.status)}<span class="animal-emoji">${escapeHtml(animal.photo || "🐄")}</span></div><div class="animal-info"><h3>${escapeHtml(animal.breed || animal.species)}</h3><p class="animal-meta">${escapeHtml(animal.species)} · ${escapeHtml(animal.sex)} · ${getAge(animal.birth)}</p><div class="animal-details"><span><strong>Race</strong>${escapeHtml(animal.breed || "Non renseignée")}</span><span><strong>Troupeau</strong>${escapeHtml((herdById(animal.herd) || {}).name || "Non assigné")}</span></div><a class="app-button secondary" href="fiche-animal.html?id=${encodeURIComponent(animal.id)}">Voir la fiche →</a></div></article>`;
  }
  function renderAnimals() {
    const params = new URLSearchParams(location.search);
    const searchInit = params.get("q") || "";
    const herdInit = params.get("herd") || "";
    const speciesOptions = ["Toutes les espèces", "Bovin", "Ovin", "Caprin"].map((option) => `<option>${option}</option>`).join("");
    const statusOptions = ["Tous les statuts", "Vivant", "Vendu", "Mort", "Disparu"].map((option) => `<option>${option}</option>`).join("");
    const herdOptions = [`<option value="">Tous les troupeaux</option>`].concat(visibleHerds().map((herd) => `<option value="${escapeHtml(herd.id)}" ${herd.id === herdInit ? "selected" : ""}>${escapeHtml(herd.name)}</option>`)).join("");
    const action = isManager ? button("+ Ajouter un animal", "add-animal") : "";
    shell(`${pageHeading("Animaux", "Retrouvez et gérez l'ensemble de vos animaux.", action)}
      <div class="filter-row"><label class="filter-search"><span>⌕</span><input class="filter-input" id="animal-search" type="search" value="${escapeHtml(searchInit)}" placeholder="Rechercher par ID, race..." aria-label="Recherche par identifiant"></label>
      <select class="filter-select" id="species-filter" aria-label="Filtrer par espèce">${speciesOptions}</select><select class="filter-select" id="status-filter" aria-label="Filtrer par statut">${statusOptions}</select><select class="filter-select" id="herd-filter" aria-label="Filtrer par troupeau">${herdOptions}</select><span class="results-count" id="results-count"></span></div><div class="animal-grid" id="animal-grid"></div>`);
    const update = () => {
      const query = document.getElementById("animal-search").value.toLocaleLowerCase("fr");
      const species = document.getElementById("species-filter").value;
      const status = document.getElementById("status-filter").value;
      const herd = document.getElementById("herd-filter").value;
      const filtered = visibleAnimals().filter((animal) => `${animal.id} ${animal.identifier} ${animal.breed} ${animal.species}`.toLocaleLowerCase("fr").includes(query) && (species === "Toutes les espèces" || animal.species === species) && (status === "Tous les statuts" || animal.status === status) && (!herd || animal.herd === herd));
      document.getElementById("results-count").textContent = `${filtered.length} ${filtered.length === 1 ? "animal" : "animaux"}`;
      document.getElementById("animal-grid").innerHTML = filtered.length ? filtered.map(animalCard).join("") : `<div class="empty-state" style="grid-column:1/-1"><strong>Aucun animal trouvé</strong>Essayez de modifier vos filtres.</div>`;
    };
    ["animal-search", "species-filter", "status-filter", "herd-filter"].forEach((id) => document.getElementById(id).addEventListener(id === "animal-search" ? "input" : "change", update));
    update();
    document.querySelectorAll("[data-action='add-animal']").forEach((el) => el.addEventListener("click", () => openAnimalForm()));
  }

  function renderAnimalProfile() {
    const id = new URLSearchParams(location.search).get("id") || "RT-001";
    const animal = animalById(id) || visibleAnimals()[0];
    if (animal && !visibleAnimals().some((item) => item.id === animal.id)) {
      location.replace("animaux.html");
      return;
    }
    if (!animal) { shell(`${pageHeading("Fiche animal", "Aucun animal n'est encore enregistré.")}<div class="empty-state">Ajoutez un animal pour consulter sa fiche.</div>`); return; }
    const actions = `${button("Exporter en PDF", "print-animal", true)}${isManager ? button("Modifier", "edit-animal", true) : ""}${button("+ Ajouter un événement", "add-event")}`;
    shell(`${pageHeading(`<a class="text-link" href="animaux.html">← Animaux</a> &nbsp; ${escapeHtml(animal.id)}`, "Fiche individuelle et historique permanent de l'animal.", actions)}
      <div class="animal-profile"><article class="profile-card"><div class="profile-art">${escapeHtml(animal.photo || "🐄")}</div><div class="profile-body"><div class="profile-title-row"><div><h2>${escapeHtml(animal.id)} / ${escapeHtml(animal.identifier)}</h2><p>${escapeHtml(animal.species)} · ${escapeHtml(animal.breed || "Race non renseignée")}</p></div>${statusPill(animal.status)}</div>
      <div class="profile-fields"><div class="profile-field"><small>SEXE</small><strong>${escapeHtml(animal.sex)}</strong></div><div class="profile-field"><small>ÂGE</small><strong>${getAge(animal.birth)}</strong></div><div class="profile-field"><small>DATE DE NAISSANCE</small><strong>${formatDate(animal.birth)}</strong></div><div class="profile-field"><small>TROUPEAU</small><strong>${escapeHtml((herdById(animal.herd) || {}).name || "Non assigné")}</strong></div><div class="profile-field"><small>PROPRIÉTAIRE</small><strong>${escapeHtml(animal.owner || "Exploitation DAGBETO")}</strong></div><div class="profile-field"><small>POIDS</small><strong>${animal.weight ? `${escapeHtml(animal.weight)} kg` : "Non renseigné"}</strong></div></div>
      <div class="qr-box"><span class="fake-qr" aria-label="QR code simulé"></span><span><strong>QR Code de l'animal</strong><small>Code simulé · ${escapeHtml(animal.identifier)}</small></span></div></div></article>
      <section class="record-panel"><div class="tabs" role="tablist"><button class="tab-button active" data-tab="history" role="tab">Historique des événements</button><button class="tab-button" data-tab="health" role="tab">Santé</button><button class="tab-button" data-tab="reproduction" role="tab">Reproduction</button><button class="tab-button" data-tab="weights" role="tab">Pesées</button><button class="tab-button" data-tab="location" role="tab">Localisation</button></div><div id="record-content" role="tabpanel"></div></section></div>`);
    document.querySelectorAll("[data-action='edit-animal']").forEach((el) => el.addEventListener("click", () => openAnimalForm(animal)));
    document.querySelectorAll("[data-action='add-event']").forEach((el) => el.addEventListener("click", () => openEventForm(animal)));
    document.querySelectorAll("[data-action='print-animal']").forEach((el) => el.addEventListener("click", () => {
      setRecordTab("history", animal);
      window.print();
    }));
    document.querySelectorAll(".tab-button").forEach((tab) => tab.addEventListener("click", () => setRecordTab(tab.dataset.tab, animal)));
    const requestedTab = location.hash.slice(1);
    const tab = ["health", "reproduction", "weights", "location"].includes(requestedTab) ? requestedTab : "history";
    setRecordTab(tab, animal);
  }
  function setRecordTab(tab, animal) {
    document.querySelectorAll(".tab-button").forEach((buttonEl) => buttonEl.classList.toggle("active", buttonEl.dataset.tab === tab));
    if (location.hash !== `#${tab}` && tab !== "history") history.replaceState(null, "", `${location.pathname}${location.search}#${tab}`);
    const relevant = visibleEvents().filter((event) => event.animalId === animal.id).sort((a, b) => `${b.date}${b.time || ""}`.localeCompare(`${a.date}${a.time || ""}`));
    const matching = relevant.filter((event) => tab === "history" || tab === "health" && ["Vaccination", "Maladie", "Traitement", "Déparasitage"].includes(event.type) || tab === "reproduction" && ["Saillie", "Gestation", "Mise bas", "Naissance"].includes(event.type) || tab === "weights" && event.type === "Pesée" || tab === "location" && ["Déplacement", "Disparition"].includes(event.type));
    const content = document.getElementById("record-content");
    if (!matching.length) { content.innerHTML = `<div class="record-empty">Aucun élément enregistré dans cette rubrique pour le moment.</div>`; return; }
    content.innerHTML = `<div class="history-list">${matching.map((event) => {
      const kind = ["Vaccination", "Maladie", "Traitement", "Déparasitage"].includes(event.type) ? "health" : ["Naissance", "Mise bas", "Gestation", "Saillie"].includes(event.type) ? "birth" : "";
      const icon = event.type === "Naissance" || event.type === "Mise bas" ? "♡" : kind === "health" ? "✚" : event.type === "Pesée" ? "⚖" : event.type === "Déplacement" ? "⌖" : "•";
      return `<article class="history-item"><span class="history-marker ${kind}">${icon}</span><div><h3>${escapeHtml(event.type)}</h3><p>${escapeHtml(event.description || "Aucune description.")}</p><small>Responsable : ${escapeHtml(event.responsible || "Non renseigné")}${event.value ? ` · ${escapeHtml(event.value)} kg` : ""}</small>${event.photo ? `<span class="history-photo" aria-label="Photo jointe">${escapeHtml(event.photo)}</span>` : ""}</div><span class="history-date">${formatDate(event.date)}<br>${escapeHtml(event.time || "")}</span></article>`;
    }).join("")}</div>`;
  }

  function renderHerds() {
    const herds = visibleHerds();
    const cards = herds.map((herd) => `<article class="herd-card"><div class="herd-top"><span class="herd-icon">♧</span><span class="herd-count">${herdCount(herd)}<small>animaux vivants</small></span></div><h3>${escapeHtml(herd.name)}</h3><p>Exploitation DAGBETO</p><div class="herd-meta"><span>Berger assigné <strong>${escapeHtml(shepherdName(herd.shepherdId))}</strong></span><span>Localisation <strong>⌖ ${escapeHtml(herd.location)}</strong></span><span>Espèces <strong>${["Bovin", "Ovin", "Caprin"].filter((species) => visibleAnimals().some((animal) => animal.herd === herd.id && animal.species === species && animal.status === "Vivant")).join(", ") || "—"}</strong></span></div><a class="app-button secondary" href="animaux.html?herd=${encodeURIComponent(herd.id)}">Voir les détails →</a></article>`).join("");
    shell(`${pageHeading("Troupeaux", "Organisez vos animaux par groupe et suivez leur localisation.", isManager ? button("+ Nouveau troupeau", "add-herd") : "")}<div class="herd-grid">${cards || `<div class="empty-state">Aucun troupeau enregistré.</div>`}</div>`);
    const addHerd = document.querySelector("[data-action='add-herd']");
    if (addHerd) addHerd.addEventListener("click", openHerdForm);
  }

  function renderShepherds() {
    const shepherds = isShepherd ? state.shepherds.filter((person) => person.id === userSession.shepherdId) : state.shepherds;
    const herds = visibleHerds();
    const cards = shepherds.map((shepherd) => {
      const herd = herdById(shepherd.herdId);
      const initials = shepherd.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
      const reports = state.reports.filter((report) => report.shepherdId === shepherd.id).length;
      return `<article class="shepherd-card"><span class="shepherd-avatar">${escapeHtml(initials)}</span><h3>${escapeHtml(shepherd.name)}</h3><span class="shepherd-phone">${escapeHtml(shepherd.phone || "Téléphone non renseigné")}</span><div class="herd-meta"><span>Troupeau assigné <strong>${escapeHtml(herd ? herd.name : "Non assigné")}</strong></span><span>Animaux suivis <strong>${herd ? herdCount(herd) : 0}</strong></span><span>Rapports déposés <strong>${reports}</strong></span></div><button class="app-button secondary" data-report-for="${escapeHtml(shepherd.id)}">Voir rapport journalier →</button></article>`;
    }).join("");
    shell(`${pageHeading(isShepherd ? "Mes rapports" : "Bergers", isShepherd ? "Consignez les observations de votre troupeau." : "L'équipe qui veille chaque jour sur votre élevage.", isManager ? button("+ Ajouter un berger", "add-shepherd") : "")}
      <div class="shepherd-grid">${cards || `<div class="empty-state">Aucun berger enregistré.</div>`}</div>
      <section class="finance-panel" id="reports" style="margin-top:20px"><div class="panel-heading"><div><h2>Rapport journalier</h2><p>Consignez les observations de vos bergers</p></div></div><form class="report-form" id="report-form">
        <div class="form-field"><label for="report-date">Date</label><input id="report-date" type="date" required value="${isoDate()}"></div>
        <div class="form-field"><label for="report-herd">Troupeau</label><select id="report-herd" required>${herds.map((herd) => `<option value="${escapeHtml(herd.id)}">${escapeHtml(herd.name)}</option>`).join("")}</select></div>
        <div class="form-field"><label for="report-shepherd">Berger responsable</label><select id="report-shepherd" required ${isShepherd ? "disabled" : ""}>${shepherds.map((shepherd) => `<option value="${escapeHtml(shepherd.id)}">${escapeHtml(shepherd.name)}</option>`).join("")}</select></div>
        <div class="form-field"><label for="report-observed">Animaux observés</label><input id="report-observed" type="number" min="0" required placeholder="Ex. 24"></div>
        <div class="form-field"><label for="report-sick">Malades</label><input id="report-sick" type="number" min="0" value="0" required></div>
        <div class="form-field"><label for="report-births">Naissances</label><input id="report-births" type="number" min="0" value="0" required></div>
        <div class="form-field"><label for="report-deaths">Décès</label><input id="report-deaths" type="number" min="0" value="0" required></div>
        <div class="form-field full"><label for="report-observations">Observations</label><textarea id="report-observations" placeholder="État du troupeau, incidents, activités du jour..."></textarea></div>
        <button class="app-button" type="submit">Enregistrer le rapport</button></form></section>
      <section class="finance-panel" style="margin-top:16px"><div class="panel-heading"><div><h2>Rapports enregistrés</h2><p>Historique des comptes rendus journaliers</p></div></div><div class="reports-list" id="reports-list"></div></section>`);
    const addShepherd = document.querySelector("[data-action='add-shepherd']");
    if (addShepherd) addShepherd.addEventListener("click", openShepherdForm);
    document.querySelectorAll("[data-report-for]").forEach((el) => el.addEventListener("click", () => {
      const reportShepherd = document.getElementById("report-shepherd");
      if (reportShepherd) reportShepherd.value = el.dataset.reportFor;
      document.getElementById("report-form").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    document.getElementById("report-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const herdId = document.getElementById("report-herd").value;
      const shepherdId = isShepherd ? userSession.shepherdId : document.getElementById("report-shepherd").value;
      if (!herds.some((herd) => herd.id === herdId) || !shepherds.some((shepherd) => shepherd.id === shepherdId)) {
        toast("Le troupeau ou le berger sélectionné n'est pas autorisé.", true);
        return;
      }
      const report = { id: makeId("rapport"), date: document.getElementById("report-date").value, herdId, shepherdId, observed: Number(document.getElementById("report-observed").value), sick: Number(document.getElementById("report-sick").value), births: Number(document.getElementById("report-births").value), deaths: Number(document.getElementById("report-deaths").value), observations: document.getElementById("report-observations").value.trim() };
      state.reports.unshift(report);
      if (!saveState()) { state.reports.shift(); return; }
      renderShepherds(); toast("Rapport journalier enregistré.");
    });
    renderReportsList();
  }
  function renderReportsList() {
    const target = document.getElementById("reports-list");
    if (!target) return;
    const reports = isShepherd ? state.reports.filter((report) => report.shepherdId === userSession.shepherdId && visibleHerds().some((herd) => herd.id === report.herdId)) : state.reports;
    target.innerHTML = reports.length ? reports.map((report) => `<article class="report-card"><div class="report-card-head"><strong>${escapeHtml(shepherdName(report.shepherdId))} · ${escapeHtml((herdById(report.herdId) || {}).name || "Troupeau")}</strong><small>${formatDate(report.date)}</small></div><div class="report-stats"><span>${report.observed} observés</span><span>${report.sick} malades</span><span>${report.births} naissances</span><span>${report.deaths} décès</span></div><p>${escapeHtml(report.observations || "Aucune observation complémentaire.")}</p></article>`).join("") : `<div class="empty-state">Aucun rapport pour le moment.</div>`;
  }

  function renderFinances() {
    const month = isoDate().slice(0, 7);
    const income = sumItems(monthTransactions("Recette", month));
    const expenses = sumItems(monthTransactions("Dépense", month));
    const profit = income - expenses;
    const actions = button("+ Ajouter une opération", "add-transaction");
    const transactions = visibleTransactions().slice().sort((a, b) => b.date.localeCompare(a.date));
    const table = (list) => list.length ? list.map((item) => `<tr><td>${formatDate(item.date)}</td><td>${escapeHtml(item.description)}</td><td>${escapeHtml(item.category)}</td><td class="amount-cell ${item.type === "Recette" ? "income" : "expense"}">${item.type === "Recette" ? "+" : "−"} ${money(item.amount)}</td></tr>`).join("") : `<tr><td colspan="4">Aucune opération enregistrée.</td></tr>`;
    shell(`${pageHeading("Finances", "Suivez vos recettes et dépenses en FCFA.", actions)}
      <section class="finance-summary"><article class="finance-total"><small>Total des recettes · ce mois</small><strong>${money(income)}</strong></article><article class="finance-total expense"><small>Total des dépenses · ce mois</small><strong>${money(expenses)}</strong></article><article class="finance-total profit"><small>Bénéfice du mois</small><strong>${money(profit)}</strong></article></section>
      <section class="panel" style="margin-bottom:15px"><div class="panel-heading"><div><h2>Compte d'exploitation</h2><p>Total recettes − total dépenses = bénéfice</p></div><span class="status-pill ${profit < 0 ? "danger" : ""}">${profit < 0 ? "Déficit" : "Bénéfice"}</span></div><div class="finance-summary" style="margin:0"><div class="finance-total"><small>Total recettes</small><strong>${money(income)}</strong></div><div class="finance-total expense"><small>Total dépenses</small><strong>− ${money(expenses)}</strong></div><div class="finance-total profit"><small>Résultat net</small><strong>${money(profit)}</strong></div></div></section>
      <div class="finance-columns"><section class="finance-panel"><div class="panel-heading"><div><h2>Dépenses</h2><p>Les coûts de votre exploitation</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>DATE</th><th>DESCRIPTION</th><th>CATÉGORIE</th><th>MONTANT</th></tr></thead><tbody>${table(transactions.filter((item) => item.type === "Dépense"))}</tbody></table></div></section>
      <section class="finance-panel"><div class="panel-heading"><div><h2>Recettes</h2><p>Les revenus de votre exploitation</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>DATE</th><th>DESCRIPTION</th><th>CATÉGORIE</th><th>MONTANT</th></tr></thead><tbody>${table(transactions.filter((item) => item.type === "Recette"))}</tbody></table></div></section></div>`);
    document.querySelector("[data-action='add-transaction']").addEventListener("click", openTransactionForm);
  }

  function openModal(title, subtitle, fields, onSave) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-header"><div><h2 id="modal-title">${title}</h2><p>${subtitle}</p></div><button type="button" class="modal-close" aria-label="Fermer">×</button></div><form id="modal-form"><div class="report-form">${fields}</div><p class="modal-error" id="modal-error" role="alert"></p><div class="modal-actions"><button type="button" class="app-button secondary" id="modal-cancel">Annuler</button><button type="submit" class="app-button">Enregistrer</button></div></form></section></div>`;
    const close = () => { root.innerHTML = ""; };
    root.querySelector(".modal-close").addEventListener("click", close);
    root.querySelector("#modal-cancel").addEventListener("click", close);
    root.querySelector(".modal-backdrop").addEventListener("click", (event) => { if (event.target === event.currentTarget) close(); });
    root.querySelector("#modal-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      let failed = false;
      try {
        onSave(formData, (message) => {
          failed = true;
          root.querySelector("#modal-error").textContent = message;
        });
        if (!failed) close();
      }
      catch (error) { console.error("Erreur lors de l'enregistrement :", error); root.querySelector("#modal-error").textContent = "Une erreur est survenue. Vérifiez les informations saisies."; }
    });
    root.querySelector("input,select,textarea")?.focus();
  }
  const field = (name, label, type, value, extra) => `<div class="form-field ${extra && extra.full ? "full" : ""}"><label for="field-${name}">${label}</label>${type === "select" ? `<select id="field-${name}" name="${name}" ${extra && extra.required ? "required" : ""}>${(extra.options || []).map((option) => `<option value="${escapeHtml(option.value)}" ${option.value === value ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select>` : type === "textarea" ? `<textarea id="field-${name}" name="${name}" placeholder="${escapeHtml(extra && extra.placeholder || "")}" ${extra && extra.required ? "required" : ""}>${escapeHtml(value || "")}</textarea>` : `<input id="field-${name}" name="${name}" type="${type}" value="${escapeHtml(value || "")}" placeholder="${escapeHtml(extra && extra.placeholder || "")}" ${extra && extra.required ? "required" : ""} ${type === "number" ? 'min="0" step="any"' : ""}>`}</div>`;

  function openAnimalForm(existing) {
    const item = existing || {};
    const species = ["Bovin", "Ovin", "Caprin"];
    const status = ["Vivant", "Vendu", "Mort", "Disparu"];
    const sex = ["Femelle", "Mâle"];
    const herds = visibleHerds().map((herd) => ({ value: herd.id, label: herd.name }));
    const fields = field("identifier", "Identifiant / boucle", "text", item.identifier, { required: true, placeholder: "Ex. BO-4521" }) +
      field("species", "Espèce", "select", item.species || "Bovin", { required: true, options: species.map((value) => ({ value, label: value })) }) +
      field("breed", "Race", "text", item.breed, { placeholder: "Ex. Borgou" }) +
      field("sex", "Sexe", "select", item.sex || "Femelle", { options: sex.map((value) => ({ value, label: value })) }) +
      field("birth", "Date de naissance", "date", item.birth) +
      field("status", "Statut", "select", item.status || "Vivant", { options: status.map((value) => ({ value, label: value })) }) +
      field("herd", "Troupeau", "select", item.herd || (herds[0] || {}).value, { options: [{ value: "", label: "Non assigné" }, ...herds] }) +
      field("weight", "Poids (kg)", "number", item.weight, { placeholder: "Ex. 250" });
    openModal(existing ? "Modifier l'animal" : "Ajouter un animal", "Les informations de l'animal sont enregistrées dans la table unique du cheptel.", fields, (formData, fail) => {
      const identifier = String(formData.get("identifier") || "").trim();
      if (!identifier) { fail("L'identifiant de l'animal est obligatoire."); return; }
      const duplicate = state.animals.some((animal) => animal.identifier.toLowerCase() === identifier.toLowerCase() && animal.id !== item.id);
      if (duplicate) { fail("Cet identifiant est déjà attribué à un animal."); return; }
      const nextAnimalNumber = Math.max(0, ...state.animals.map((animal) => Number((animal.id.match(/^RT-(\d+)$/) || [])[1]) || 0)) + 1;
      const record = { ...item, id: item.id || `RT-${String(nextAnimalNumber).padStart(3, "0")}`, identifier, species: formData.get("species"), breed: String(formData.get("breed") || "").trim(), sex: formData.get("sex"), birth: formData.get("birth"), status: formData.get("status"), herd: formData.get("herd"), owner: item.owner || "Exploitation DAGBETO", weight: Number(formData.get("weight")) || 0, photo: item.photo || ({ Bovin: "🐄", Ovin: "🐑", Caprin: "🐐" }[formData.get("species")]) };
      const existingIndex = existing ? state.animals.findIndex((animal) => animal.id === existing.id) : -1;
      if (existingIndex >= 0) state.animals[existingIndex] = record; else state.animals.unshift(record);
      if (!saveState()) {
        if (existingIndex >= 0) state.animals[existingIndex] = existing;
        else state.animals.shift();
        fail("Les modifications n'ont pas pu être enregistrées.");
        return;
      }
      location.href = `fiche-animal.html?id=${encodeURIComponent(record.id)}`;
    });
  }

  function openEventForm(animal) {
    const typeOptions = EVENT_TYPES.map((value) => ({ value, label: value }));
    const fields = field("type", "Nature de l'événement", "select", "Vaccination", { required: true, options: typeOptions }) +
      field("date", "Date", "date", isoDate(), { required: true }) +
      field("time", "Heure", "time", new Date().toTimeString().slice(0, 5), { required: true }) +
      field("responsible", "Responsable", "text", userSession.name, { required: true }) +
      field("description", "Description", "textarea", "", { full: true, placeholder: "Détails utiles sur l'événement...", required: true });
    openModal("Ajouter un événement", `Nouvel événement pour ${animal.id}. L'historique existant sera conservé.`, fields, (formData, fail) => {
      const event = { id: makeId("evt"), animalId: animal.id, type: formData.get("type"), date: formData.get("date"), time: formData.get("time"), responsible: String(formData.get("responsible") || "").trim(), description: String(formData.get("description") || "").trim() };
      if (!event.date || !event.time || !event.responsible || !event.description || !EVENT_TYPES.includes(event.type)) { fail("Complétez tous les champs de l'événement."); return; }
      const linked = animalById(animal.id);
      const previousStatus = linked && linked.status;
      const previousWeight = linked && linked.weight;
      state.events.unshift(event);
      if (linked && event.type === "Vente") linked.status = "Vendu";
      if (linked && event.type === "Décès") linked.status = "Mort";
      if (linked && event.type === "Disparition") linked.status = "Disparu";
      if (!saveState()) {
        state.events.shift();
        if (linked) { linked.status = previousStatus; linked.weight = previousWeight; }
        fail("L'événement n'a pas pu être enregistré.");
        return;
      }
      renderAnimalProfile();
    });
  }

  function openHerdForm() {
    const shepherds = state.shepherds.map((person) => ({ value: person.id, label: person.name }));
    const fields = field("name", "Nom du troupeau", "text", "", { required: true, placeholder: "Ex. Troupeau Ouest" }) +
      field("location", "Localisation", "text", "", { required: true, placeholder: "Commune, département" }) +
      field("shepherdId", "Berger assigné", "select", "", { options: [{ value: "", label: "Non assigné" }, ...shepherds] });
    openModal("Créer un troupeau", "Organisez vos animaux dans un nouveau groupe.", fields, (formData, fail) => {
      const name = String(formData.get("name") || "").trim();
      if (!name) { fail("Le nom du troupeau est obligatoire."); return; }
      const herd = { id: makeId("troupeau"), name, location: String(formData.get("location") || "").trim(), shepherdId: formData.get("shepherdId") || "" };
      state.herds.push(herd);
      if (!saveState()) { state.herds.pop(); fail("Le troupeau n'a pas pu être enregistré."); return; }
      renderHerds(); toast("Troupeau créé.");
    });
  }
  function openShepherdForm() {
    const herds = state.herds.map((herd) => ({ value: herd.id, label: herd.name }));
    const fields = field("name", "Nom complet", "text", "", { required: true, placeholder: "Ex. Moussa Saka" }) +
      field("phone", "Téléphone", "tel", "", { required: true, placeholder: "+229 ..." }) +
      field("herdId", "Troupeau assigné", "select", "", { options: [{ value: "", label: "Non assigné" }, ...herds] });
    openModal("Ajouter un berger", "Ajoutez un membre à votre équipe d'élevage.", fields, (formData, fail) => {
      const name = String(formData.get("name") || "").trim();
      if (!name) { fail("Le nom du berger est obligatoire."); return; }
      const shepherd = { id: makeId("berger"), name, phone: String(formData.get("phone") || "").trim(), herdId: formData.get("herdId") || "" };
      state.shepherds.push(shepherd);
      if (!saveState()) { state.shepherds.pop(); fail("Le berger n'a pas pu être enregistré."); return; }
      renderShepherds(); toast("Berger ajouté.");
    });
  }
  function openTransactionForm() {
    const categories = ["Alimentation", "Santé", "Transport", "Vente d'animal", "Vente de lait", "Main-d'œuvre", "Équipement", "Autre"];
    const fields = field("type", "Type d'opération", "select", "Dépense", { required: true, options: ["Dépense", "Recette"].map((value) => ({ value, label: value })) }) +
      field("date", "Date", "date", isoDate(), { required: true }) +
      field("category", "Catégorie", "select", "Alimentation", { required: true, options: categories.map((value) => ({ value, label: value })) }) +
      field("amount", "Montant (FCFA)", "number", "", { required: true, placeholder: "Ex. 25000" }) +
      field("description", "Description", "textarea", "", { full: true, required: true, placeholder: "Détail de l'opération..." });
    openModal("Ajouter une opération", "Choisissez une catégorie pour alimenter votre compte d'exploitation.", fields, (formData, fail) => {
      const amount = Number(formData.get("amount"));
      if (!(amount > 0)) { fail("Le montant doit être supérieur à zéro."); return; }
      const transaction = { id: makeId("fin"), type: formData.get("type"), date: formData.get("date"), category: formData.get("category"), amount, description: String(formData.get("description") || "").trim() };
      state.transactions.unshift(transaction);
      if (!saveState()) { state.transactions.shift(); fail("L'opération n'a pas pu être enregistrée."); return; }
      renderFinances(); toast("Opération financière enregistrée.");
    });
  }

  function exportData() {
    try {
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `rumitrack-donnees-${isoDate()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Export JSON téléchargé.");
    } catch (error) {
      console.error("Impossible d'exporter les données RUMITRACK :", error);
      toast("L'export JSON a échoué.", true);
    }
  }

  function resetDemoData() {
    if (!window.confirm("Réinitialiser les données de démonstration ? Toutes les modifications locales seront remplacées.")) return;
    try {
      localStorage.removeItem(STORE_KEY);
      location.reload();
    } catch (error) {
      console.error("Impossible de réinitialiser les données RUMITRACK :", error);
      toast("La réinitialisation a échoué.", true);
    }
  }

  function renderLanding() {
    const toggle = document.querySelector(".menu-toggle");
    if (toggle) toggle.addEventListener("click", () => {
      const nav = document.querySelector(".landing-nav");
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll(".landing-nav a").forEach((link) => link.addEventListener("click", () => {
      const nav = document.querySelector(".landing-nav");
      if (nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    }));
    document.querySelectorAll("[data-action='logout']").forEach((logoutButton) => logoutButton.addEventListener("click", logout));
  }

  if (page === "landing") renderLanding();
  else if (page === "dashboard") renderDashboard();
  else if (page === "animals") renderAnimals();
  else if (page === "animal") renderAnimalProfile();
  else if (page === "herds") renderHerds();
  else if (page === "shepherds") renderShepherds();
  else if (page === "finances") renderFinances();
  window.addEventListener("resize", () => {
    if (page === "dashboard") drawDashboardCharts();
  });
})();
