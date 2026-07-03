const portalData = {
  links: [
    ["Home", "मुख्य पृष्ठ", "index.html"],
    ["About Panchayat", "पंचायत परिचय", "pages/about.html"],
    ["Village Information", "ग्राम जानकारी", "pages/village-information.html"],
    ["Panchayat Members", "पंचायत सदस्य", "pages/panchayat-members.html"],
    ["Government Schemes", "सरकारी योजनाएं", "pages/government-schemes.html"],
    ["Development Projects", "विकास परियोजनाएं", "pages/development-projects.html"],
    ["Agriculture", "कृषि", "pages/agriculture.html"],
    ["Weather", "मौसम", "pages/weather.html"],
    ["Mandi Prices", "मंडी भाव", "pages/mandi-prices.html"],
    ["Notice Board", "सूचना पट्ट", "pages/notice-board.html"],
    ["Gallery", "गैलरी", "pages/gallery.html"],
    ["Downloads", "डाउनलोड", "pages/downloads.html"],
    ["Emergency Contacts", "आपातकालीन संपर्क", "pages/emergency-contacts.html"],
    ["Contact", "संपर्क", "pages/contact.html"]
  ],
  notices: [
    { en: "Gram Sabha meeting on water conservation scheduled for 12 July 2026.", hi: "जल संरक्षण पर ग्राम सभा बैठक 12 जुलाई 2026 को निर्धारित है।" },
    { en: "Scholarship document verification camp will run from 15 to 18 July.", hi: "छात्रवृत्ति दस्तावेज सत्यापन शिविर 15 से 18 जुलाई तक चलेगा।" },
    { en: "Street light maintenance drive starts in Ward 3 and Ward 4 this week.", hi: "वार्ड 3 और 4 में स्ट्रीट लाइट रखरखाव अभियान इस सप्ताह शुरू होगा।" }
  ]
};

const getPrefix = () => document.body.dataset.page === "home" ? "" : "../";
const translatePage = (lang) => {
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.body.classList.toggle("lang-hi", lang === "hi");
  document.querySelectorAll("[data-en]").forEach((el) => {
    const text = el.dataset[lang];
    if (text) el.textContent = text;
  });
  document.querySelectorAll("[data-placeholder-en]").forEach((el) => {
    el.placeholder = el.dataset[`placeholder${lang === "hi" ? "Hi" : "En"}`] || el.placeholder;
  });
  document.querySelectorAll("[data-lang-choice]").forEach((btn) => btn.classList.toggle("active", btn.dataset.langChoice === lang));
  localStorage.setItem("portalLang", lang);
};

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  const icon = document.querySelector("#themeToggle i");
  if (icon) icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  localStorage.setItem("portalTheme", theme);
};

const animateCounters = () => {
  const counters = document.querySelectorAll(".counter");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = "true";
      const target = Number(entry.target.dataset.count || 0);
      const duration = 1300;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        entry.target.textContent = Math.round(target * progress).toLocaleString("en-IN");
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: .35 });
  counters.forEach((counter) => obs.observe(counter));
};

const setupSearch = () => {
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("globalSearch");
  const results = document.getElementById("searchResults");
  const open = () => { overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); setTimeout(() => input.focus(), 40); };
  const close = () => { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); };
  document.querySelectorAll("[data-search-open]").forEach((b) => b.addEventListener("click", open));
  document.querySelectorAll("[data-search-close]").forEach((b) => b.addEventListener("click", close));
  overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const prefix = getPrefix();
    const matches = portalData.links.filter(([en, hi]) => `${en} ${hi}`.toLowerCase().includes(q)).slice(0, 7);
    results.innerHTML = matches.length && q ? matches.map(([en, hi, href]) => `<a class="search-result" href="${prefix}${href}"><strong>${en}</strong><span>${hi}</span></a>`).join("") : `<div class="search-result">Try: schemes, weather, mandi, notices, contact</div>`;
  });
};

const setupNewsletter = () => {
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const btn = form.querySelector("button");
      btn.innerHTML = '<i class="fa-solid fa-check"></i>';
      setTimeout(() => { btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>'; form.reset(); }, 1600);
    });
  });
};

window.initGoogleVillageMap = () => {
  const mapEl = document.getElementById("googleMap");
  if (!mapEl || !window.google) return;
  const center = { lat: 26.9124, lng: 75.7873 };
  const map = new google.maps.Map(mapEl, { center, zoom: 13, mapTypeControl: false });
  new google.maps.Marker({ position: center, map, title: "Sundarpur Gram Panchayat" });
};

const initLeafletMap = (id = "villageMap") => {
  const el = document.getElementById(id);
  if (!el || !window.L || el.dataset.loaded) return;
  el.dataset.loaded = "true";
  const map = L.map(id).setView([26.9124, 75.7873], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
  L.marker([26.9124, 75.7873]).addTo(map).bindPopup("Sundarpur Gram Panchayat").openPopup();
};

document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 750, once: true, offset: 80 });
  translatePage(localStorage.getItem("portalLang") || "en");
  applyTheme(localStorage.getItem("portalTheme") || "light");
  document.querySelectorAll("[data-lang-choice]").forEach((btn) => btn.addEventListener("click", () => translatePage(btn.dataset.langChoice)));
  document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  animateCounters();
  setupSearch();
  setupNewsletter();
  initLeafletMap("villageMap");
  initLeafletMap("contactMap");
  setTimeout(() => document.getElementById("siteLoader")?.classList.add("hide"), 450);
  const top = document.getElementById("backToTop");
  window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 500));
  top?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
