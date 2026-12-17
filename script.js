// Knit-Tech site — no external libraries needed.
(function () {
  var ENQUIRY_EMAIL = "hitechtradefairtup@gmail.com";
  var SHOW_START = new Date("2028-03-03T10:00:00+05:30");

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Header shadow once scrolled
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Countdown
  var cd = document.getElementById("countdown");
  function tick() {
    var ms = SHOW_START - new Date();
    if (ms <= 0) { cd.innerHTML = "<p class='live'>Knit-Tech 2028 is on now. See you at the show!</p>"; return; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cd.querySelector('[data-unit="days"]').textContent = d;
    cd.querySelector('[data-unit="hours"]').textContent = String(h).padStart(2, "0");
    cd.querySelector('[data-unit="mins"]').textContent = String(m).padStart(2, "0");
    setTimeout(tick, 30000);
  }
  tick();

  // Category carousel arrows (native scroll-snap underneath)
  var track = document.getElementById("category-carousel");
  document.querySelectorAll(".carousel-controls .arrow").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = track.querySelector(".card");
      var step = card ? card.getBoundingClientRect().width + 20 : 300;
      track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: "smooth" });
    });
  });

  // Enquiry form -> pre-filled email
  var form = document.getElementById("enquiry-form");
  var err = document.getElementById("form-error");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var missing = ["company", "name", "phone", "email"].filter(function (k) { return !f[k].value.trim(); });
    if (missing.length) { err.textContent = "Please fill in company, name, phone and email."; f[missing[0]].focus(); return; }
    if (!f.email.checkValidity()) { err.textContent = "Please enter a valid email address."; f.email.focus(); return; }
    err.textContent = "";
    var subject = "Knit-Tech 2028 enquiry (" + f.role.value + "): " + f.company.value.trim();
    var body = [
      "Company: " + f.company.value.trim(),
      "Contact: " + f.name.value.trim(),
      "Phone: " + f.phone.value.trim(),
      "Email: " + f.email.value.trim(),
      "I am a: " + f.role.value,
      "Category: " + f.category.value,
      "",
      f.message.value.trim()
    ].join("\n");
    window.location.href = "mailto:" + ENQUIRY_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
