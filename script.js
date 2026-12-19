const illustrationColors = [
  ["#dceeff", "#7eb8ed", "#293e61"],
  ["#f1e5ff", "#b992e9", "#49346f"],
  ["#e1f4ec", "#83c7a6", "#275745"],
  ["#fff0dd", "#f0b37c", "#704b31"],
  ["#e5e9f2", "#a9b5ce", "#39435d"],
];

function makeProductIllustration(filename) {
  const name = filename.toLowerCase();
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const [light, accent, dark] = illustrationColors[hash % illustrationColors.length];
  let product;

  if (/iphone|galaxy|pixel|vivo|oppo|realme|redmi|motorola|nothing|oneplus|phone|smartphone|tablet/.test(name)) {
    product = `
      <rect x="300" y="185" width="270" height="610" rx="48" fill="${dark}"/>
      <rect x="315" y="200" width="240" height="580" rx="38" fill="${light}"/>
      <rect x="330" y="225" width="210" height="530" rx="28" fill="url(#screen)"/>
      <path d="M330 590 Q425 430 540 310 V755 H330Z" fill="${accent}" opacity=".72"/>
      <rect x="393" y="210" width="85" height="20" rx="10" fill="${dark}"/>
      <circle cx="430" cy="484" r="95" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
      <circle cx="430" cy="484" r="72" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
      <rect x="625" y="265" width="185" height="500" rx="38" fill="${accent}" stroke="${dark}" stroke-width="13" transform="rotate(8 625 265)"/>
      <circle cx="682" cy="330" r="20" fill="${dark}"/><circle cx="724" cy="336" r="20" fill="${dark}"/><circle cx="686" cy="374" r="20" fill="${dark}"/>
    `;
  } else if (/tv|television/.test(name)) {
    product = `
      <rect x="145" y="250" width="710" height="440" rx="24" fill="${dark}"/>
      <rect x="165" y="270" width="670" height="400" rx="12" fill="url(#screen)"/>
      <circle cx="520" cy="465" r="150" fill="${accent}" opacity=".65"/>
      <path d="M165 590 Q360 390 520 520 T835 430 V670 H165Z" fill="${light}" opacity=".55"/>
      <path d="M420 690 L390 760 H610 L580 690Z" fill="${dark}"/>
      <rect x="320" y="758" width="360" height="22" rx="11" fill="${dark}"/>
    `;
  } else if (/fridge|refrigerator/.test(name)) {
    product = `
      <rect x="300" y="150" width="400" height="670" rx="30" fill="${dark}"/>
      <rect x="318" y="168" width="364" height="636" rx="22" fill="url(#appliance)"/>
      <path d="M320 465 H680" stroke="${dark}" stroke-opacity=".4" stroke-width="8"/>
      <rect x="630" y="270" width="14" height="135" rx="7" fill="${dark}" opacity=".55"/>
      <rect x="630" y="510" width="14" height="120" rx="7" fill="${dark}" opacity=".55"/>
      <path d="M340 205 Q450 170 570 200" stroke="#fff" stroke-opacity=".55" stroke-width="8" fill="none"/>
    `;
  } else if (/washer|washing/.test(name)) {
    product = `
      <rect x="230" y="235" width="540" height="530" rx="42" fill="${dark}"/>
      <rect x="250" y="255" width="500" height="490" rx="32" fill="url(#appliance)"/>
      <rect x="270" y="275" width="460" height="105" rx="20" fill="${dark}" opacity=".9"/>
      <circle cx="350" cy="328" r="27" fill="${light}" stroke="${accent}" stroke-width="9"/>
      <circle cx="435" cy="328" r="27" fill="${light}" stroke="${accent}" stroke-width="9"/>
      <circle cx="520" cy="328" r="27" fill="${light}" stroke="${accent}" stroke-width="9"/>
      <circle cx="500" cy="545" r="125" fill="${dark}" opacity=".86"/>
      <circle cx="500" cy="545" r="96" fill="${light}" stroke="${accent}" stroke-width="12"/>
      <circle cx="500" cy="545" r="58" fill="none" stroke="${dark}" stroke-opacity=".3" stroke-width="8"/>
    `;
  } else if (/(?:^|[-_])ac(?:[-_.]|$)|air.?condition|split/.test(name)) {
    product = `
      <rect x="150" y="335" width="700" height="270" rx="52" fill="${dark}"/>
      <rect x="170" y="350" width="660" height="220" rx="38" fill="url(#appliance)"/>
      <path d="M210 530 Q500 570 790 530" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      <path d="M280 578 Q300 640 265 710 M500 582 Q520 645 490 710 M720 578 Q740 640 710 710" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="8" stroke-linecap="round"/>
      <circle cx="730" cy="410" r="7" fill="${accent}"/>
    `;
  } else if (/geyser|water.?heater|heater/.test(name)) {
    product = `
      <rect x="315" y="165" width="370" height="640" rx="150" fill="${dark}"/>
      <rect x="335" y="185" width="330" height="600" rx="135" fill="url(#appliance)"/>
      <rect x="400" y="310" width="200" height="230" rx="95" fill="${accent}" opacity=".7"/>
      <path d="M450 460 Q470 420 490 460 T530 460 T570 460" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <circle cx="455" cy="665" r="13" fill="#50a6d8"/><circle cx="545" cy="665" r="13" fill="#e58a72"/>
    `;
  } else if (/store|shop/.test(name)) {
    product = `
      <rect x="155" y="320" width="690" height="455" rx="20" fill="${dark}"/>
      <path d="M125 330 L205 190 H795 L875 330Z" fill="${accent}"/>
      <rect x="205" y="375" width="250" height="400" fill="${light}"/>
      <rect x="485" y="375" width="310" height="235" rx="10" fill="#d9efff"/>
      <path d="M485 492 H795 M640 375 V610" stroke="${dark}" stroke-opacity=".35" stroke-width="8"/>
      <rect x="535" y="640" width="120" height="135" fill="${accent}" opacity=".65"/>
      <path d="M250 290 H750" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>
    `;
  } else {
    product = `
      <rect x="310" y="230" width="380" height="540" rx="48" fill="${dark}"/>
      <rect x="330" y="250" width="340" height="500" rx="32" fill="url(#appliance)"/>
      <circle cx="500" cy="455" r="105" fill="${accent}" opacity=".6"/>
      <circle cx="500" cy="455" r="62" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="8"/>
      <rect x="410" y="655" width="180" height="15" rx="8" fill="${dark}" opacity=".45"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
    <defs>
      <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="appliance" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="${light}"/></linearGradient>
      <radialGradient id="bg"><stop stop-color="#fff"/><stop offset="1" stop-color="${light}"/></radialGradient>
    </defs>
    <rect width="1000" height="1000" rx="42" fill="url(#bg)"/>
    <ellipse cx="500" cy="830" rx="310" ry="35" fill="${dark}" opacity=".1"/>
    ${product}
    <rect x="365" y="875" width="270" height="34" rx="17" fill="#fff" fill-opacity=".72"/>
    <text x="500" y="898" text-anchor="middle" fill="${dark}" fill-opacity=".7" font-family="Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="2">ILLUSTRATIVE IMAGE</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function showProductIllustration(image) {
  const failedSource = image.getAttribute("src");
  if (!failedSource || failedSource.startsWith("data:image/svg+xml")) return;
  image.alt = "";
  image.src = makeProductIllustration(failedSource);
}

document.addEventListener("error", (event) => {
  if (event.target instanceof HTMLImageElement) showProductIllustration(event.target);
}, true);

document.querySelectorAll("img").forEach((image) => {
  if (image.getAttribute("src") && image.complete && image.naturalWidth === 0) showProductIllustration(image);
});

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");

function setNav(open) {
  header.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
  setNav(!header.classList.contains("nav-open"));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setNav(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNav(false);
});

document.addEventListener("click", (event) => {
  if (header.classList.contains("nav-open") && !header.contains(event.target)) {
    setNav(false);
  }
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const progressBar = document.querySelector(".scroll-progress");

if (progressBar) {
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(doc.scrollTop / max, 1) : 0})`;
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
}

const WA_PHONE = "917887662278";
const WA_BASE = `https://wa.me/${WA_PHONE}`;

document.querySelectorAll("[data-wa-model]").forEach((link) => {
  const model = link.getAttribute("data-wa-model");
  const text = `Hi SM Mobile, I am interested in the ${model}. Please share the best price and availability.`;
  link.href = `${WA_BASE}?text=${encodeURIComponent(text)}`;
});

const searchOpenBtn = document.getElementById("search-open");
const searchPanel = document.getElementById("search-panel");
const searchInput = document.getElementById("phone-search");
const searchResults = document.getElementById("search-results");

if (searchOpenBtn && searchPanel && searchInput && searchResults) {
  const cardTargets = [...document.querySelectorAll(".product-grid .product-card")].map((card) => {
    const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const line = card.querySelector(".product-line")?.textContent.trim() || "";
    return { el: card, brand, name, keywords: `${brand} ${name} ${line}` };
  });

  const modelTargets = [...document.querySelectorAll(".brand-group .model-card")].map((card) => {
    const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const model = card.querySelector("[data-wa-model]")?.getAttribute("data-wa-model") || "";
    return { el: card, brand, name, keywords: `${brand} ${name} ${model}` };
  });

  const allTargets = [...cardTargets, ...modelTargets];
  const resultArrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>';

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const seen = new Set();
    const matches = q
      ? allTargets.filter((target) => {
          if (!target.keywords.toLowerCase().includes(q)) return false;
          const key = `${target.brand}|${target.name}`;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
      : cardTargets;

    searchResults.textContent = "";

    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = `No match for “${query.trim()}”. `;
      const wa = document.createElement("a");
      wa.href = `${WA_BASE}?text=${encodeURIComponent("Hi SM Mobile, I am looking for a phone model that is not listed on your website. Can you help?")}`;
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.textContent = "Ask us on WhatsApp";
      empty.append(wa, " — we can arrange most models.");
      searchResults.appendChild(empty);
      return;
    }

    const count = document.createElement("p");
    count.className = "search-count";
    count.textContent = q
      ? `${matches.length} ${matches.length === 1 ? "match" : "matches"}`
      : `All products (${matches.length})`;
    searchResults.appendChild(count);

    matches.forEach((target) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result";
      btn.innerHTML = `<span class="search-result-text"><span class="search-result-brand"></span><span class="search-result-name"></span></span>${resultArrow}`;
      btn.querySelector(".search-result-brand").textContent = target.brand;
      btn.querySelector(".search-result-name").textContent = target.name;
      btn.addEventListener("click", () => {
        closeSearch(false);
        target.el.scrollIntoView({ behavior: "smooth", block: "center" });
        target.el.classList.remove("search-highlight");
        void target.el.offsetWidth;
        target.el.classList.add("search-highlight");
        setTimeout(() => target.el.classList.remove("search-highlight"), 1900);
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    setNav(false);
    searchPanel.hidden = false;
    document.body.classList.add("search-open");
    searchOpenBtn.setAttribute("aria-expanded", "true");
    renderSearch(searchInput.value);
    searchInput.focus({ preventScroll: true });
  }

  function closeSearch(restoreFocus = true) {
    if (searchPanel.hidden) return;
    searchPanel.hidden = true;
    document.body.classList.remove("search-open");
    searchOpenBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) searchOpenBtn.focus({ preventScroll: true });
  }

  searchOpenBtn.addEventListener("click", openSearch);
  searchInput.addEventListener("input", () => renderSearch(searchInput.value));
  searchPanel.addEventListener("click", (event) => {
    if (event.target.closest("[data-search-close]")) closeSearch();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSearch();
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const form = document.getElementById("enquiry-form");
const formNote = document.getElementById("form-note");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name) {
      formNote.textContent = "Please enter your name.";
      formNote.className = "form-note is-error";
      form.querySelector('[name="name"]').focus();
      return;
    }

    if (phone && !/^[+\d][\d\s-]{8,14}$/.test(phone)) {
      formNote.textContent = "Please enter a valid phone number.";
      formNote.className = "form-note is-error";
      form.querySelector('[name="phone"]').focus();
      return;
    }

    let text = `Hi SM Mobile! My name is ${name}.`;
    if (phone) text += ` My number is ${phone}.`;
    text += ` I'm interested in: ${interest}.`;
    if (message) text += ` ${message}`;

    formNote.textContent = "Opening WhatsApp…";
    formNote.className = "form-note is-success";
    window.open(`${WA_BASE}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}

const PHONE_SPECS = {
  "Apple iPhone 18 Pro Max": {
    display: "6.9″ LTPO OLED, 120Hz",
    chip: "Apple A20 Pro",
    rear: "48MP main + 48MP 4x tele + 48MP ultrawide",
    front: "18MP autofocus",
    battery: "5,391 mAh · 25W MagSafe",
    memory: "12GB RAM · 256GB–2TB",
  },
  "Samsung Galaxy S26 Ultra": {
    display: "6.9″ LTPO AMOLED 2X, 120Hz",
    chip: "Snapdragon 8 Elite Gen 5",
    rear: "200MP + 50MP 5x tele + 10MP 3x tele + 50MP ultrawide",
    front: "12MP",
    battery: "5,000 mAh · 60W wired",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "Google Pixel 11 Pro XL": {
    display: "6.8″ LTPO OLED, 120Hz",
    chip: "Google Tensor G6",
    rear: "50MP + 48MP 5x tele + 48MP ultrawide",
    front: "42MP",
    battery: "5,115 mAh · 45W wired",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "Vivo X500 Pro Max": {
    display: "6.85″ AMOLED, 1–144Hz",
    chip: "MediaTek Dimensity 9600 Pro",
    rear: "50MP OIS main + 200MP ZEISS APO tele + 50MP ultrawide",
    front: "50MP autofocus",
    battery: "7,800mAh · 90W wired · 40W wireless",
    memory: "12GB RAM · 256–512GB",
  },
  "OPPO Find X10": {
    display: "6.59″ AMOLED, 1–120Hz · 144Hz in select games",
    chip: "MediaTek Dimensity 9600M",
    rear: "200MP OIS main + 200MP OIS tele + 50MP AF ultrawide + 3.2MP spectral",
    front: "50MP autofocus",
    battery: "8,000mAh typical (global) · 80W wired · 50W wireless",
    memory: "12GB RAM · 256–512GB",
  },
  "OPPO Find X10 Pro Max": {
    display: "6.78″ AMOLED, 1–120Hz · 144Hz in select games",
    chip: "MediaTek Dimensity 9600 Pro",
    rear: "200MP OIS main + 200MP OIS tele + 200MP AF ultrawide + 3.2MP spectral",
    front: "50MP autofocus",
    battery: "8,000mAh typical (global) · 80W wired · 50W wireless",
    memory: "12–16GB RAM · 512GB",
  },
  "Vivo X300 FE": {
    display: "6.31″ LTPO AMOLED, 120Hz",
    chip: "Snapdragon 8 Gen 5",
    rear: "50MP + 50MP 3x tele + 8MP ultrawide",
    front: "50MP",
    battery: "6,500 mAh · 90W wired",
    memory: "12GB RAM · 256–512GB",
  },
  "OPPO Reno16 5G": {
    display: "6.32″ AMOLED, 120Hz",
    chip: "Snapdragon 7 Gen 4",
    rear: "50MP + 50MP 3.5x tele + 50MP ultrawide",
    front: "50MP",
    battery: "6,700 mAh · 80W wired",
    memory: "8–12GB RAM · 256–512GB",
  },
  "Realme 16 Pro": {
    display: "6.78″ AMOLED, 144Hz",
    chip: "Dimensity 7300 Max",
    rear: "200MP + 8MP ultrawide",
    front: "50MP",
    battery: "7,000 mAh · 80W wired",
    memory: "8–12GB RAM · 128–512GB",
  },
  "OPPO Reno16c 5G": {
    display: "6.57″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 7300 Energy",
    rear: "50MP OIS + 50MP 3.5x tele + 8MP ultrawide",
    front: "50MP autofocus ultrawide",
    battery: "7,000 mAh · 80W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Apple iPhone 17 Pro Max": {
    display: "6.9″ LTPO OLED, 120Hz",
    chip: "Apple A19 Pro",
    rear: "48MP + 48MP 4x tele + 48MP ultrawide",
    front: "18MP Center Stage",
    battery: "4,823 mAh · PD 3.2 wired",
    memory: "12GB RAM · 256GB–2TB",
  },
  "Samsung Galaxy S25 Ultra": {
    display: "6.9″ LTPO AMOLED 2X, 120Hz",
    chip: "Snapdragon 8 Elite",
    rear: "200MP + 50MP 5x tele + 10MP 3x tele + 50MP ultrawide",
    front: "12MP",
    battery: "5,000 mAh · 45W wired",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "OPPO Find X8 Pro": {
    display: "6.78″ LTPO AMOLED, 120Hz",
    chip: "MediaTek Dimensity 9400",
    rear: "50MP + 50MP 3x + 50MP 6x tele + 50MP ultrawide",
    front: "32MP",
    battery: "5,910 mAh · 80W wired",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "Realme 16T": {
    display: "6.81″ IPS LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP wide + auxiliary lens",
    front: "16MP",
    battery: "8,000 mAh · 45W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "Realme P4 Power": {
    display: "6.8″ AMOLED, 144Hz",
    chip: "MediaTek Dimensity 7400 Ultra",
    rear: "50MP OIS wide + 8MP ultrawide",
    front: "16MP",
    battery: "10,001 mAh · 80W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "OPPO Reno 15 Pro 5G": {
    display: "6.32″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 8450",
    rear: "200MP OIS + 50MP 3.5x tele + 50MP ultrawide",
    front: "50MP autofocus ultrawide",
    battery: "6,200 mAh · 80W wired",
    memory: "12GB RAM · 256–512GB",
  },
  "OPPO Reno 15 5G": {
    display: "6.59″ AMOLED, 120Hz",
    chip: "Snapdragon 7 Gen 4",
    rear: "50MP OIS + 50MP 3.5x tele + 8MP ultrawide",
    front: "50MP autofocus ultrawide",
    battery: "6,500 mAh · 80W wired",
    memory: "8–12GB RAM · 256–512GB",
  },
  "Apple iPhone 15": {
    display: "6.1″ Super Retina XDR OLED, 60Hz",
    chip: "Apple A16",
    rear: "48MP main + 12MP ultrawide",
    front: "12MP autofocus",
    battery: "3,349 mAh · 20W+ wired · 15W MagSafe",
    memory: "6GB RAM · 128–512GB",
  },
  "Apple iPhone 16": {
    display: "6.1″ OLED, 60Hz",
    chip: "Apple A18",
    rear: "48MP main + 12MP ultrawide",
    front: "12MP autofocus",
    battery: "3,561 mAh · 25W+ wired · 25W MagSafe",
    memory: "8GB RAM · 128–512GB",
  },
  "Apple iPhone 16 Pro Max": {
    display: "6.9″ LTPO Super Retina XDR OLED, 120Hz",
    chip: "Apple A18 Pro",
    rear: "48MP main + 12MP 5x tele + 48MP ultrawide",
    front: "12MP autofocus",
    battery: "4,685 mAh · 25W+ wired · 25W MagSafe",
    memory: "8GB RAM · 256GB–1TB",
  },
  "Apple iPhone 17": {
    display: "6.3″ OLED, 120Hz",
    chip: "Apple A19",
    rear: "48MP main + 48MP ultrawide",
    front: "18MP Center Stage",
    battery: "3,692 mAh · 25W+ wired · 25W MagSafe",
    memory: "8GB RAM · 256–512GB",
  },
  "Apple iPhone 17 Pro": {
    display: "6.3″ OLED, 120Hz",
    chip: "Apple A19 Pro",
    rear: "48MP main + 48MP 4x tele + 48MP ultrawide",
    front: "18MP Center Stage",
    battery: "3,988 mAh · 25W+ wired · 25W MagSafe",
    memory: "12GB RAM · 256GB–1TB",
  },
  "Apple iPhone Air": {
    display: "6.5″ Super Retina XDR OLED, 120Hz",
    chip: "Apple A19 Pro",
    rear: "48MP main",
    front: "18MP Center Stage",
    battery: "3,149 mAh · 20W wired · 25W MagSafe",
    memory: "8GB RAM · 256GB–1TB",
  },
  "Google Pixel 10 Pro": {
    display: "6.3″ LTPO OLED, 120Hz",
    chip: "Google Tensor G5",
    rear: "50MP main + 48MP 5x tele + 48MP ultrawide",
    front: "42MP autofocus",
    battery: "4,870 mAh · 30W wired · 15W wireless",
    memory: "16GB RAM · 256GB–1TB",
  },
  "Google Pixel 10a": {
    display: "6.3″ OLED, 120Hz",
    chip: "Google Tensor G4",
    rear: "48MP main + 13MP ultrawide",
    front: "13MP autofocus",
    battery: "5,100 mAh · 30W wired · 10W wireless",
    memory: "8GB RAM · 256GB",
  },
  "Google Pixel 11": {
    display: "6.3″ OLED, 120Hz",
    chip: "Google Tensor G6",
    rear: "48MP main + 13MP ultrawide + 10.8MP 5x tele",
    front: "10.5MP autofocus",
    battery: "4,985 mAh · 30W wired · 25W wireless",
    memory: "12GB RAM · 256–512GB",
  },
  "Google Pixel 11 Pro": {
    display: "6.3″ LTPO OLED, 120Hz",
    chip: "Google Tensor G6",
    rear: "50MP main + 48MP 5x tele + 48MP ultrawide",
    front: "42MP autofocus",
    battery: "4,850 mAh · 30W wired · 25W wireless",
    memory: "12–16GB RAM · 256–512GB",
  },
  "Motorola Edge 70 Fusion 5G": {
    display: "6.8″ Extreme AMOLED, 144Hz",
    chip: "Snapdragon 7s Gen 4",
    rear: "50MP main + 13MP ultrawide",
    front: "32MP",
    battery: "7,000 mAh · 68W wired",
    memory: "8–12GB RAM · 128–512GB",
  },
  "Motorola Edge 70 Pro 5G": {
    display: "6.8″ Extreme AMOLED, 144Hz",
    chip: "MediaTek Dimensity 8500 Extreme",
    rear: "50MP main + 50MP ultrawide",
    front: "50MP",
    battery: "6,500 mAh · 90W wired",
    memory: "8–12GB RAM · 256GB",
  },
  "Motorola G Max 5G": {
    display: "6.72″ LCD, 120Hz",
    chip: "Snapdragon 6s Gen 4",
    rear: "50MP main + 8MP ultrawide",
    front: "32MP",
    battery: "7,000 mAh · 30W wired",
    memory: "4–6GB RAM · 128GB",
  },
  "Motorola G37 5G": {
    display: "6.67″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6400",
    rear: "50MP main",
    front: "8MP",
    battery: "5,200 mAh · 20W wired",
    memory: "4GB RAM · 64GB",
  },
  "Motorola G37 Power 5G": {
    display: "6.67″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6400",
    rear: "50MP main",
    front: "8MP",
    battery: "7,000 mAh · 30W wired",
    memory: "4–8GB RAM · 64–128GB",
  },
  "Motorola G77 Power 5G": {
    display: "6.72″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6400",
    rear: "50MP main + 8MP ultrawide",
    front: "32MP",
    battery: "7,000 mAh · 30W wired",
    memory: "4–8GB RAM · 128GB",
  },
  "Nothing Phone 3": {
    display: "6.67″ AMOLED, 120Hz",
    chip: "Snapdragon 8s Gen 4",
    rear: "50MP main + 50MP 3x tele + 50MP ultrawide",
    front: "50MP autofocus",
    battery: "5,500 mAh · 65W wired · 15W wireless",
    memory: "12–16GB RAM · 256–512GB",
  },
  "Nothing Phone 4a": {
    display: "6.78″ AMOLED, 120Hz",
    chip: "Snapdragon 7s Gen 4",
    rear: "50MP main + 50MP tele + 8MP ultrawide",
    front: "32MP",
    battery: "5,400 mAh · 50W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Nothing Phone 4a Pro": {
    display: "6.83″ AMOLED, 144Hz",
    chip: "Snapdragon 7 Gen 4",
    rear: "50MP main + 50MP tele + 8MP ultrawide",
    front: "32MP",
    battery: "5,400 mAh · 50W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Nothing Phone 4b": {
    display: "6.77″ Super AMOLED, 120Hz",
    chip: "Snapdragon 6 Gen 4",
    rear: "50MP main + 8MP ultrawide",
    front: "16MP",
    battery: "6,000 mAh · 33W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "OPPO A6 5G": {
    display: "6.75″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 2MP auxiliary",
    front: "8MP",
    battery: "7,000 mAh · 45W wired",
    memory: "4–6GB RAM · 128–256GB",
  },
  "OPPO A6x 5G": {
    display: "6.75″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "13MP main",
    front: "5MP",
    battery: "6,500 mAh · 45W wired",
    memory: "4–6GB RAM · 64–128GB",
  },
  "OPPO F33 5G": {
    display: "6.57″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 6360 Max",
    rear: "50MP main + 2MP auxiliary",
    front: "16MP",
    battery: "7,000 mAh · 80W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "OPPO F35 5G": {
    display: "6.57″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 6360 Max",
    rear: "50MP main + 2MP auxiliary",
    front: "50MP autofocus",
    battery: "8,000 mAh · 80W wired",
    memory: "6–8GB RAM · 128GB",
  },
  "OPPO F35 Pro 5G": {
    display: "6.78″ AMOLED, 144Hz",
    chip: "MediaTek Dimensity 7360 Max",
    rear: "50MP main + 8MP ultrawide",
    front: "50MP autofocus",
    battery: "8,000 mAh · 80W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "OPPO Find X8": {
    display: "6.59″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 9400",
    rear: "50MP main + 50MP 3x tele + 50MP ultrawide",
    front: "32MP autofocus",
    battery: "5,630 mAh · 80W wired · 50W wireless",
    memory: "12–16GB RAM · 256–512GB",
  },
  "OPPO Find X9 5G": {
    display: "6.59″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 9500",
    rear: "50MP main + 50MP 3x tele + 50MP ultrawide + 2MP monochrome",
    front: "32MP autofocus",
    battery: "7,025 mAh · 80W wired · 50W wireless",
    memory: "12–16GB RAM · 256–512GB",
  },
  "OPPO K14x 5G": {
    display: "6.75″ IPS LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 2MP depth",
    front: "5MP",
    battery: "6,500 mAh · 45W wired",
    memory: "4–6GB RAM · 64–256GB",
  },
  "OPPO Pad 5 5G": {
    display: "12.1″ LCD, 120Hz",
    chip: "MediaTek Dimensity 7300 Ultra",
    rear: "8MP",
    front: "8MP",
    battery: "10,050 mAh · 33W wired",
    memory: "8GB RAM · 256GB (5G)",
  },
  "Realme C83": {
    display: "6.8″ IPS LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "13MP main",
    front: "5MP",
    battery: "7,000 mAh · 15W wired",
    memory: "4–6GB RAM · 64–128GB",
  },
  "Realme C85": {
    display: "6.8″ IPS LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main",
    front: "8MP",
    battery: "7,000 mAh · 45W wired",
    memory: "4–6GB RAM · 128GB",
  },
  "Realme Narzo 90x": {
    display: "6.8″ LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 2MP depth",
    front: "8MP",
    battery: "7,000 mAh · 60W wired",
    memory: "4–8GB RAM · 128GB",
  },
  "Realme P4 Lite": {
    display: "6.81″ LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "13MP main",
    front: "5MP",
    battery: "7,000 mAh · 15W wired",
    memory: "4–6GB RAM · 64–128GB",
  },
  "Realme P4R": {
    display: "6.81″ LCD, 144Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main",
    front: "8MP",
    battery: "8,000 mAh · 45W wired",
    memory: "4–6GB RAM · 64–256GB",
  },
  "Realme P4x": {
    display: "6.72″ LCD, 144Hz",
    chip: "MediaTek Dimensity 7400 Ultra",
    rear: "50MP main + 2MP depth",
    front: "8MP",
    battery: "7,000 mAh · 45W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "Redmi 15A 5G": {
    display: "6.9″ IPS LCD, 120Hz",
    chip: "Unisoc T8300",
    rear: "32MP main",
    front: "8MP",
    battery: "6,300 mAh · 15W wired",
    memory: "4–6GB RAM · 64–128GB",
  },
  "Redmi 17 5G": {
    display: "6.9″ IPS LCD, 120Hz",
    chip: "Snapdragon 4 Gen 5",
    rear: "50MP main",
    front: "8MP",
    battery: "7,900 mAh · 45W wired",
    memory: "6–8GB RAM · 128GB",
  },
  "Redmi Note 15 Pro+ 5G": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "Snapdragon 7s Gen 4",
    rear: "200MP main + 8MP ultrawide",
    front: "32MP",
    battery: "6,500 mAh · 100W wired",
    memory: "8–16GB RAM · 256–512GB",
  },
  "Redmi Note 17 5G": {
    display: "6.99″ AMOLED, 120Hz",
    chip: "Snapdragon 4 Gen 4",
    rear: "50MP main",
    front: "8MP",
    battery: "8,000 mAh · 45W wired",
    memory: "6–8GB RAM · 128GB",
  },
  "Redmi Note 17 Pro": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "Snapdragon 6s Gen 4",
    rear: "50MP main + 8MP ultrawide",
    front: "16MP",
    battery: "9,000 mAh · 67W wired",
    memory: "8GB RAM · 128–256GB",
  },
  "Redmi Note 17 Pro Max": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "Snapdragon 6 Gen 5",
    rear: "50MP main + 8MP ultrawide",
    front: "32MP",
    battery: "10,000 mAh · 100W wired",
    memory: "8–12GB RAM · 256GB",
  },
  "Redmi Pad 2": {
    display: "11″ IPS LCD, 90Hz",
    chip: "MediaTek Helio G100 Ultra",
    rear: "8MP",
    front: "5MP",
    battery: "9,000 mAh · 18W wired",
    memory: "4–8GB RAM · 128–256GB",
  },
  "Redmi Pad 2 Pro": {
    display: "12.1″ IPS LCD, 120Hz",
    chip: "Snapdragon 7s Gen 4",
    rear: "8MP",
    front: "8MP",
    battery: "12,000 mAh · 33W wired",
    memory: "8GB RAM · 128–256GB",
  },
  "Samsung Galaxy A07 5G": {
    display: "6.74″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 2MP depth",
    front: "8MP",
    battery: "6,000 mAh · 25W wired",
    memory: "4–6GB RAM · 128GB",
  },
  "Samsung Galaxy A08": {
    display: "6.7″ PLS LCD, 90Hz",
    chip: "MediaTek Helio G99",
    rear: "50MP main + 2MP depth",
    front: "8MP",
    battery: "6,000 mAh · 25W wired",
    memory: "4GB RAM · 64GB",
  },
  "Samsung Galaxy A16 5G": {
    display: "6.7″ Super AMOLED, 90Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 5MP ultrawide + 2MP macro",
    front: "13MP",
    battery: "5,000 mAh · 25W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "Samsung Galaxy A27 5G": {
    display: "6.7″ Super AMOLED, 120Hz",
    chip: "Snapdragon 6 Gen 3",
    rear: "50MP main + 5MP ultrawide + 2MP macro",
    front: "12MP autofocus",
    battery: "5,000 mAh · 25W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "Samsung Galaxy A36 5G": {
    display: "6.7″ Super AMOLED, 120Hz",
    chip: "Snapdragon 6 Gen 3",
    rear: "50MP main + 8MP ultrawide + 5MP macro",
    front: "12MP",
    battery: "5,000 mAh · 45W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Samsung Galaxy A37 5G": {
    display: "6.7″ Super AMOLED, 120Hz",
    chip: "Exynos 1480",
    rear: "50MP main + 8MP ultrawide + 5MP macro",
    front: "12MP",
    battery: "5,000 mAh · 45W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Samsung Galaxy A56 5G": {
    display: "6.7″ Super AMOLED, 120Hz",
    chip: "Exynos 1580",
    rear: "50MP main + 12MP ultrawide + 5MP macro",
    front: "12MP",
    battery: "5,000 mAh · 45W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Samsung Galaxy A57 5G": {
    display: "6.7″ Super AMOLED+, 120Hz",
    chip: "Exynos 1680",
    rear: "50MP main + 12MP ultrawide + 5MP macro",
    front: "12MP",
    battery: "5,000 mAh · 45W wired",
    memory: "8–12GB RAM · 256GB",
  },
  "Samsung Galaxy F70e 5G": {
    display: "6.7″ IPS LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + 2MP auxiliary",
    front: "8MP",
    battery: "6,000 mAh · 25W wired",
    memory: "4–6GB RAM · 128GB",
  },
  "Samsung Galaxy Tab A11 5G": {
    display: "8.7″ LCD, 90Hz",
    chip: "MediaTek Helio G99",
    rear: "8MP",
    front: "5MP",
    battery: "5,100 mAh · 15W wired",
    memory: "4–8GB RAM · 64–128GB",
  },
  "Samsung Galaxy Z Fold 8": {
    display: "7.6″ Dynamic AMOLED 2X, 120Hz LTPO",
    chip: "Snapdragon 8 Elite Gen 5 for Galaxy",
    rear: "50MP main + 50MP ultrawide",
    front: "10MP ultrawide",
    battery: "4,800 mAh · 45W wired · 20W wireless",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "Samsung Galaxy Z Fold 8 Ultra": {
    display: "8″ Dynamic AMOLED 2X, 120Hz",
    chip: "Snapdragon 8 Elite Gen 5 for Galaxy",
    rear: "200MP main + 10MP 3x tele + 50MP ultrawide",
    front: "10MP ultrawide",
    battery: "5,000 mAh · 45W wired · 20W wireless",
    memory: "12–16GB RAM · 256GB–1TB",
  },
  "Vivo T5e": {
    display: "6.74″ LCD, 90Hz",
    chip: "Unisoc T7225",
    rear: "8MP main",
    front: "5MP",
    battery: "5,500 mAh · 15W wired",
    memory: "4GB RAM · 64GB",
  },
  "Vivo T5 Lite": {
    display: "6.74″ LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + auxiliary lens",
    front: "5MP",
    battery: "6,500 mAh · 44W wired",
    memory: "4–6GB RAM · 64–256GB",
  },
  "Vivo S2": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 7360 Turbo",
    rear: "50MP main + 2MP auxiliary",
    front: "32MP",
    battery: "7,050 mAh · 44W wired",
    memory: "8GB RAM · 128–256GB",
  },
  "Vivo S2 FE": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 7300e",
    rear: "50MP main + 2MP auxiliary",
    front: "32MP",
    battery: "10,000 mAh · 44W wired",
    memory: "6–8GB RAM · 128GB",
  },
  "Vivo T5x": {
    display: "6.76″ LCD, 120Hz",
    chip: "MediaTek Dimensity 7400 Turbo",
    rear: "50MP main + 2MP depth",
    front: "32MP",
    battery: "7,200 mAh · 44W wired",
    memory: "6–8GB RAM · 128–256GB",
  },
  "Vivo V70 FE": {
    display: "6.83″ AMOLED, 120Hz",
    chip: "MediaTek Dimensity 7360 Turbo",
    rear: "200MP main + 8MP ultrawide",
    front: "50MP autofocus",
    battery: "7,000 mAh · 90W wired",
    memory: "8–12GB RAM · 128–256GB",
  },
  "Vivo V80 5G": {
    display: "6.59″ AMOLED, 144Hz",
    chip: "Snapdragon 7 Gen 4",
    rear: "50MP main + 50MP 3x periscope tele + 8MP ultrawide",
    front: "50MP autofocus",
    battery: "7,200 mAh · 90W wired",
    memory: "8GB RAM · 128–512GB",
  },
  "Vivo X Fold 6": {
    display: "8.02″ LTPO AMOLED, 120Hz",
    chip: "MediaTek Dimensity 9500 Super Edition",
    rear: "200MP main + 50MP 3x periscope tele + 50MP ultrawide",
    front: "20MP",
    battery: "6,900 mAh · 80W wired · 40W wireless",
    memory: "12GB RAM · 512GB",
  },
  "Vivo Y11 5G": {
    display: "6.74″ IPS LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "13MP main + auxiliary lens",
    front: "5MP",
    battery: "6,500 mAh · 15W wired",
    memory: "4GB RAM · 64–128GB",
  },
  "Vivo Y21 5G": {
    display: "6.74″ IPS LCD, 120Hz",
    chip: "MediaTek Dimensity 6300",
    rear: "50MP main + auxiliary lens",
    front: "5MP",
    battery: "6,500 mAh · 44W wired",
    memory: "4–8GB RAM · 64–128GB",
  },
  "Vivo Y31T": {
    display: "6.75″ LCD, 120Hz",
    chip: "Snapdragon 4 Gen 2",
    rear: "50MP main + 2MP auxiliary",
    front: "8MP",
    battery: "7,200 mAh · 44W wired",
    memory: "4–6GB RAM · 128GB",
  },
  "Vivo Y51 Pro": {
    display: "6.75″ LCD, 120Hz",
    chip: "MediaTek Dimensity 7360 Turbo",
    rear: "50MP main + 2MP auxiliary",
    front: "8MP",
    battery: "7,200 mAh · 44W wired",
    memory: "8GB RAM · 128–256GB",
  },
};

const SPEC_ROWS = [
  ["display", "Display"],
  ["chip", "Chipset"],
  ["rear", "Rear camera"],
  ["front", "Front camera"],
  ["battery", "Battery"],
  ["memory", "Memory"],
];

const specIndex = new Map(
  Object.entries(PHONE_SPECS).map(([label, spec]) => [label.toLowerCase().replace(/[^a-z0-9]/g, ""), spec])
);

const specFor = (label) => specIndex.get(label.toLowerCase().replace(/[^a-z0-9]/g, "")) || null;

const modelSpecDialog = document.getElementById("model-spec-dialog");

if (modelSpecDialog) {
  const modelSpecImage = document.getElementById("model-spec-image");
  const modelSpecBrand = document.getElementById("model-spec-brand");
  const modelSpecTitle = document.getElementById("model-spec-title");
  const modelSpecDesc = document.getElementById("model-spec-desc");
  const modelSpecList = document.getElementById("model-spec-list");
  const modelSpecWa = document.getElementById("model-spec-wa");
  const modelSpecClose = modelSpecDialog.querySelector("[data-model-spec-close]");
  let lastModelTrigger = null;

  const closeModelSpecs = () => {
    if (!modelSpecDialog.open) return;
    modelSpecDialog.close();
    document.body.classList.remove("model-spec-open");
    if (lastModelTrigger?.isConnected) lastModelTrigger.focus({ preventScroll: true });
  };

  const openModelSpecs = (card, trigger) => {
    const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const label = brand && !name.toLowerCase().startsWith(brand.toLowerCase()) ? `${brand} ${name}` : name;
    const image = card.querySelector(".product-media img");
    const description = card.querySelector(".product-line")?.textContent.trim() || "";
    const waModel = card.querySelector("[data-wa-model]")?.getAttribute("data-wa-model") || label;
    const spec = specFor(label);

    modelSpecBrand.textContent = brand;
    modelSpecTitle.textContent = name || label;
    modelSpecDesc.textContent = description;
    modelSpecDesc.hidden = !description;
    modelSpecImage.src = image?.getAttribute("src") || "";
    modelSpecImage.alt = image?.alt || `${label} smartphone`;
    modelSpecWa.href = `${WA_BASE}?text=${encodeURIComponent(`Hi SM Mobile, I am interested in the ${waModel}. Please share the best price and availability.`)}`;
    modelSpecList.textContent = "";

    if (spec) {
      SPEC_ROWS.forEach(([key, rowLabel]) => {
        const row = document.createElement("div");
        row.className = "model-spec-row";
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = rowLabel;
        detail.textContent = spec[key] || "Ask in store";
        row.append(term, detail);
        modelSpecList.appendChild(row);
      });
    } else {
      const empty = document.createElement("p");
      empty.className = "model-spec-empty";
      empty.textContent = "Ask our team in store for the full specifications of this model.";
      modelSpecList.appendChild(empty);
    }

    lastModelTrigger = trigger;
    if (!modelSpecDialog.open) modelSpecDialog.showModal();
    document.body.classList.add("model-spec-open");
    modelSpecClose.focus({ preventScroll: true });
  };

  document.querySelectorAll("#latest .product-card, #recent .product-card, #models .product-card").forEach((card) => {
    const media = card.querySelector(".product-media");
    const image = media?.querySelector("img");
    if (!media || !image) return;

    const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
    const name = card.querySelector("h3")?.textContent.trim() || "";
    const label = brand && !name.toLowerCase().startsWith(brand.toLowerCase()) ? `${brand} ${name}` : name;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "model-image-trigger";
    trigger.dataset.modelLabel = label;
    trigger.setAttribute("aria-label", `View ${label} specifications`);
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "model-spec-dialog");
    trigger.addEventListener("click", () => openModelSpecs(card, trigger));

    const hint = document.createElement("span");
    hint.className = "model-spec-hint";
    hint.textContent = "View specs";
    hint.setAttribute("aria-hidden", "true");
    media.append(trigger, hint);
  });

  modelSpecClose.addEventListener("click", closeModelSpecs);
  modelSpecDialog.addEventListener("click", (event) => {
    if (event.target === modelSpecDialog) closeModelSpecs();
  });
  modelSpecDialog.addEventListener("close", () => {
    document.body.classList.toggle("model-spec-open", modelSpecDialog.open);
    if (!modelSpecDialog.open && lastModelTrigger?.isConnected) lastModelTrigger.focus({ preventScroll: true });
  });
}

const compareSlots = [...document.querySelectorAll("[data-compare-slot]")];
const compareHint = document.getElementById("compare-hint");
const compareResult = document.getElementById("compare-result");
const compareResultGrid = document.getElementById("compare-result-grid");

if (compareSlots.length && compareHint) {
  const catalogue = new Map();

  document.querySelectorAll("#latest .product-card, #recent .product-card, #models .product-card").forEach((card) => {
    const brand = card.querySelector(".product-brand")?.textContent.trim() || "";
    const name = card.querySelector("h3")?.textContent.trim() || "";
    if (!name) return;
    const label = brand && !name.toLowerCase().startsWith(brand.toLowerCase()) ? `${brand} ${name}` : name;
    const image = card.querySelector(".product-media img");
    const desc = card.querySelector(".product-line")?.textContent.trim() || "";
    const wa = card.querySelector("[data-wa-model]")?.getAttribute("data-wa-model") || label;
    const existing = catalogue.get(label);
    if (!existing) {
      catalogue.set(label, {
        label,
        brand,
        name,
        img: image?.getAttribute("src") || "",
        imgAlt: image?.alt || label,
        desc,
        wa,
      });
    } else if (!existing.desc && desc) {
      existing.desc = desc;
    }
  });

  const brands = new Map();
  catalogue.forEach(({ brand }, label) => {
    if (!brands.has(brand)) brands.set(brand, []);
    brands.get(brand).push(label);
  });

  compareSlots.forEach((select) => {
    select.append(new Option("Choose a phone", ""));
    brands.forEach((labels, brand) => {
      const group = document.createElement("optgroup");
      group.label = brand;
      labels.forEach((label) => group.append(new Option(label, label)));
      select.append(group);
    });
  });

  compareSlots[0].value = "Apple iPhone 18 Pro Max";
  compareSlots[1].value = "Samsung Galaxy S26 Ultra";

  const renderCompareResult = (labels) => {
    if (!compareResult || !compareResultGrid) return;
    compareResultGrid.textContent = "";
    const items = labels.map((label) => catalogue.get(label)).filter(Boolean);
    compareResult.hidden = items.length < 2;
    if (items.length < 2) return;

    const hasSpecs = items.some((item) => specFor(item.label));
    compareResultGrid.style.setProperty("--compare-cols", String(items.length));

    const addRow = (className) => {
      const row = document.createElement("div");
      row.className = `compare-row ${className}`;
      compareResultGrid.appendChild(row);
      return row;
    };

    const head = addRow("compare-row-head");
    const corner = document.createElement("div");
    corner.className = "compare-key";
    corner.setAttribute("aria-hidden", "true");
    head.appendChild(corner);

    items.forEach((item) => {
      const cell = document.createElement("div");
      cell.className = "compare-model";

      const media = document.createElement("div");
      media.className = "compare-model-media";
      if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.imgAlt;
        img.loading = "lazy";
        media.appendChild(img);
      }

      const brand = document.createElement("p");
      brand.className = "compare-model-brand";
      brand.textContent = item.brand;

      const name = document.createElement("h4");
      name.className = "compare-model-name";
      name.textContent = item.name;

      const line = document.createElement("p");
      line.className = "compare-model-line";
      line.textContent = item.desc || "We can arrange this model — ask for stock.";

      cell.append(media, brand, name, line);
      head.appendChild(cell);
    });

    if (hasSpecs) {
      SPEC_ROWS.forEach(([key, label]) => {
        const row = addRow("compare-row-spec");
        const keyCell = document.createElement("div");
        keyCell.className = "compare-key";
        keyCell.textContent = label;
        row.appendChild(keyCell);
        items.forEach((item) => {
          const value = document.createElement("div");
          value.className = "compare-val";
          const spec = specFor(item.label);
          if (spec && spec[key]) {
            value.textContent = spec[key];
          } else {
            value.textContent = "Ask in store";
            value.classList.add("is-muted");
          }
          row.appendChild(value);
        });
      });
    }

    const priceRow = addRow("compare-row-price");
    const priceKey = document.createElement("div");
    priceKey.className = "compare-key";
    priceKey.textContent = "Today’s price";
    priceRow.appendChild(priceKey);

    items.forEach((item) => {
      const cell = document.createElement("div");
      cell.className = "compare-val compare-val-price";
      const link = document.createElement("a");
      link.className = "compare-price-link";
      link.href = `${WA_BASE}?text=${encodeURIComponent(`Hi SM Mobile, I am interested in the ${item.wa}. Please share the best price and availability.`)}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.innerHTML = 'Ask best price <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg>';
      cell.appendChild(link);
      priceRow.appendChild(cell);
    });
  };

  const syncCompare = () => {
    const picked = [...new Set(compareSlots.map((select) => select.value).filter(Boolean))];
    const ready = picked.length >= 2;
    compareHint.textContent = ready
      ? "Your comparison is shown below."
      : "Pick at least two different phones.";
    compareHint.classList.toggle("is-warn", !ready);
    renderCompareResult(picked);
  };

  compareSlots.forEach((select) => select.addEventListener("change", syncCompare));

  document.querySelectorAll("[data-compare-pair]").forEach((button) => {
    button.addEventListener("click", () => {
      const models = button.getAttribute("data-compare-pair").split("|");
      compareSlots.forEach((select, index) => {
        select.value = models[index] ? models[index].trim() : "";
      });
      syncCompare();
      if (compareResult) compareResult.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  syncCompare();
}

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
