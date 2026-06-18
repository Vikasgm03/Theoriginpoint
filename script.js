/* =========================================================
   The Origin Point — site logic
   Edit the CONFIG / DATA blocks below to update the site.
   ========================================================= */

/* ----- EDIT ME: core config ----- */
const CONFIG = {
  whatsappNumber: "919999999999", // <-- replace with Vikas's number (country code, no +)
  whatsappMessage: "Hello Vikas, I would like to support The Origin Point.",
  fundingGoal: 2000000,           // ₹20,00,000
  currentRaised: 350000           // <-- edit this raised value
};

/* ----- Ecosystem businesses ----- */
const ECOSYSTEM = [
  { name: "Vihara", tag: "Live soon", icon: "fa-store", desc: "A rural ecommerce platform connecting local communities and businesses." },
  { name: "Origin Bakery", tag: "Launching 2026", icon: "fa-bread-slice", desc: "A modern bakery and sweet shop focused on quality, hygiene and innovation." },
  { name: "Origin Clothing", tag: "Planned", icon: "fa-shirt", desc: "A future clothing brand under The Origin Point." },
  { name: "Future Ventures", tag: "Coming soon", icon: "fa-seedling", desc: "More businesses solving real problems and creating jobs." }
];

/* ----- Roadmap ----- */
const ROADMAP = [
  { year: "2026", milestone: "Origin Bakery launch" },
  { year: "2027", milestone: "Vihara expansion" },
  { year: "2028", milestone: "Origin Clothing" },
  { year: "2029", milestone: "Additional ventures" }
];

/* ----- Funding breakdown ----- */
const BREAKDOWN = [
  { label: "Equipment", note: "Ovens, mixers, machinery", icon: "fa-gears" },
  { label: "Interior", note: "Store fit-out & branding", icon: "fa-paint-roller" },
  { label: "Marketing", note: "Launch & local reach", icon: "fa-bullhorn" },
  { label: "Working Capital", note: "First months of operations", icon: "fa-wallet" }
];

/* ----- Supporters wall ----- */
const SUPPORTERS = [
  { name: "Aarav Mehta", amount: "₹25,000", message: "Backing the vision from day one." },
  { name: "Priya Nair", amount: "₹10,000", message: "Rural jobs change everything. Proud to help." },
  { name: "Rohan Gupta", amount: "₹50,000", message: "Build it well. Cheering you on." },
  { name: "Sneha Rao", amount: "₹5,000", message: "Every journey starts somewhere — go for it!" },
  { name: "Imran Khan", amount: "₹15,000", message: "Love that this stays close to home." },
  { name: "Divya Shetty", amount: "₹8,000", message: "Can't wait for Origin Bakery to open." }
];

/* ========================================================= */

const inr = (n) => "₹" + n.toLocaleString("en-IN");
const $ = (id) => document.getElementById(id);

/* ----- Render ecosystem cards ----- */
function renderEcosystem() {
  $("ecosystemCards").innerHTML = ECOSYSTEM.map((b) => `
    <article class="card reveal">
      <div class="card__icon"><i class="fa-solid ${b.icon}"></i></div>
      <span class="card__tag">${b.tag}</span>
      <h3 class="card__name">${b.name}</h3>
      <p class="card__desc">${b.desc}</p>
    </article>`).join("");
}

/* ----- Render roadmap ----- */
function renderRoadmap() {
  $("roadmap").innerHTML = ROADMAP.map((r) => `
    <li class="reveal">
      <div class="roadmap__year">${r.year}</div>
      <div class="roadmap__milestone">${r.milestone}</div>
    </li>`).join("");
}

/* ----- Render funding ----- */
function renderFunding() {
  const pct = Math.min(100, Math.round((CONFIG.currentRaised / CONFIG.fundingGoal) * 100));
  $("goalAmount").textContent = inr(CONFIG.fundingGoal);
  $("raisedAmount").textContent = inr(CONFIG.currentRaised);
  $("breakdown").innerHTML = BREAKDOWN.map((b) => `
    <div class="breakdown__item glass reveal">
      <div class="breakdown__icon"><i class="fa-solid ${b.icon}"></i></div>
      <div class="breakdown__text"><strong>${b.label}</strong><small>${b.note}</small></div>
    </div>`).join("");

  // animate bar when funding section enters view
  const bar = $("barFill");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        bar.style.width = pct + "%";
        $("progressBar").setAttribute("aria-valuenow", pct);
        animateCount($("progressPct"), 0, pct, 1400);
        obs.disconnect();
      }
    });
  }, { threshold: 0.4 });
  obs.observe($("funding"));
}

function animateCount(el, from, to, dur) {
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = Math.round(from + (to - from) * p);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ----- Render supporters ----- */
function renderSupporters() {
  $("supporters").innerHTML = SUPPORTERS.map((s) => {
    const initials = s.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return `
      <article class="supporter reveal">
        <div class="supporter__head">
          <div class="supporter__avatar">${initials}</div>
          <div>
            <div class="supporter__name">${s.name}</div>
            <div class="supporter__amount">${s.amount}</div>
          </div>
        </div>
        <p class="supporter__msg">"${s.message}"</p>
      </article>`;
  }).join("");
}

/* ----- WhatsApp links ----- */
function wireWhatsApp() {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  ["supportWhatsApp", "contactWhatsApp"].forEach((id) => {
    const el = $(id);
    if (el) el.href = url;
  });
}

/* ----- Nav: scrolled state + mobile toggle ----- */
function wireNav() {
  const nav = $("nav");
  const links = document.querySelector(".nav__links");
  const toggle = $("navToggle");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 30);
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
    $("scrollBar").style.width = (scrolled * 100) + "%";
  }, { passive: true });

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ----- Scroll reveal ----- */
function wireReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* ----- Init ----- */
document.addEventListener("DOMContentLoaded", () => {
  renderEcosystem();
  renderRoadmap();
  renderFunding();
  renderSupporters();
  wireWhatsApp();
  wireNav();
  wireReveal();
  $("year").textContent = new Date().getFullYear();
});
