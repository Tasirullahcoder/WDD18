// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close menu after clicking a link (mobile)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== Smooth Scroll & Active Link =====
const links = document.querySelectorAll(".nav-link");
const sections = [...links].map((l) =>
  document.querySelector(l.getAttribute("href"))
);

function setActiveLink() {
  const pos = window.scrollY + 120; // offset for sticky header
  sections.forEach((sec, i) => {
    if (!sec) return;
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const link = links[i];
    if (pos >= top && pos < bottom) {
      links.forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
    }
  });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

// Smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

// ===== Footer Year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Contact Form (front-end validation only) =====
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "";

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  // Simple checks
  if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
    statusEl.textContent = "Please fill out all fields.";
    statusEl.style.color = "#ff9b9b";
    return;
  }

  try {
    // Example only (no backend). Replace with your endpoint:
    // const res = await fetch('/api/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) });
    // if (!res.ok) throw new Error('Network error');
    await new Promise((r) => setTimeout(r, 800)); // simulate
    statusEl.textContent = "Thanks! Your message has been sent.";
    statusEl.style.color = "#7affc3";
    form.reset();
  } catch (err) {
    statusEl.textContent = "Something went wrong. Please try again later.";
    statusEl.style.color = "#ff9b9b";
  }
});
