// ===============================
// Portfolio interactions
// ===============================
if (window.AOS) {
  AOS.init({ duration: 850, once: true, offset: 70 });
}

(() => {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  const syncThemeButton = () => {
    if (!toggleBtn) return;
    const dark = html.classList.contains("dark");
    toggleBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    toggleBtn.setAttribute("aria-pressed", String(dark));
    toggleBtn.title = dark ? "Switch to light mode" : "Switch to dark mode";
  };
  syncThemeButton();

  toggleBtn?.addEventListener("click", () => {
    html.classList.toggle("dark");
    localStorage.setItem("theme", html.classList.contains("dark") ? "dark" : "light");
    syncThemeButton();
  });

  // ===============================
  // Toast Notification Functions
  // ===============================
  window.showToast = function(message, color = "bg-green-600") {
    const toast = document.getElementById("toast");
    const messageSpan = document.getElementById("toast-message");
    if (!toast || !messageSpan) return;
    toast.classList.remove("translate-x-full");
    toast.classList.add(color);
    messageSpan.textContent = message;
    toast.style.display = "flex";
    window.setTimeout(window.hideToast, 4000);
  };

  window.hideToast = function() {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.classList.add("translate-x-full");
    window.setTimeout(() => {
      toast.style.display = "none";
      toast.className = "fixed bottom-6 right-6 z-50 hidden max-w-xs w-full px-6 py-4 rounded-lg shadow-lg text-white font-medium flex items-center justify-between transition-transform transform translate-x-full";
    }, 300);
  };

  // ===============================
  // Contact form submission
  // ===============================
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { Accept: "application/json" }
      });
      if (response.ok) {
        form.reset();
        window.showToast("✅ Message sent successfully!");
      } else {
        const data = await response.json();
        if (data.errors) {
          window.showToast("⚠️ " + data.errors.map(error => error.message).join(", "), "bg-red-600");
        } else {
          throw new Error("Unknown form submission error");
        }
      }
    } catch (error) {
      window.showToast("❌ Submission failed. Please try again.", "bg-red-600");
    }
  });

  // ===============================
  // Project carousel
  // ===============================
  if (window.Swiper && document.querySelector(".mySwiper")) {
    new Swiper(".mySwiper", {
      effect: "slide",
      grabCursor: true,
      loop: true,
      spaceBetween: 30,
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
    });
  }

  // Typing headline (Typed.js is loaded after this script in the HTML pages).
  const initTypingHeadline = () => {
    if (window.Typed && document.querySelector(".typing-role")) {
      new Typed(".typing-role", {
        strings: [" Senior Technical Support Engineer at iTechwx"],
        typeSpeed: 30,
        backSpeed: 30,
        loop: true,
        showCursor: true,
        cursorChar: "|"
      });
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTypingHeadline, { once: true });
  } else {
    initTypingHeadline();
  }

  // Resume QR codes
  if (window.QRCode) {
    const qrOptions = {
      width: 96,
      margin: 1,
      color: { dark: "#1f2937", light: "#ffffff" }
    };
    const englishQr = document.getElementById("resumeQR_EN");
    const vietnameseQr = document.getElementById("resumeQR_VI");
    if (englishQr) QRCode.toCanvas(englishQr, "https://misax10.github.io/IT-Support-portfolio/Khoa_Diep_CV_English_Version.pdf", qrOptions);
    if (vietnameseQr) QRCode.toCanvas(vietnameseQr, "https://misax10.github.io/IT-Support-portfolio/Khoa_Diep_CV_Vietnamese_Version.pdf", qrOptions);
  }

  // Keep the selected language without forcing redirects on page load.
  document.querySelectorAll("a[lang-switch]").forEach(link => {
    link.addEventListener("click", () => {
      localStorage.setItem("lang", link.getAttribute("lang-switch"));
    });
  });
})();

// Preserve the existing inline CV download and toast controls.
