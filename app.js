// ====================================
// CONFIGURATION
// ====================================

const CONFIG = {
  email: "faqihnaufal058@gmail.com", // Ganti dengan email Anda
  whatsapp: "6281385366905", // Ganti dengan nomor WA Anda (format: 628xxx tanpa +)
  whatsappDisplay: "+62 813-8536-6905", // Format tampilan nomor WA
};

// ====================================
// UTILITY FUNCTIONS
// ====================================

// Debounce function untuk optimasi performa
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Smooth scroll dengan offset untuk fixed header
const smoothScroll = (target, offset = 80) => {
  const element = document.querySelector(target);
  if (!element) return;

  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
};

// Intersection Observer untuk animasi on scroll
const observeElements = (selector, callback, options = {}) => {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
    ...options,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, defaultOptions);

  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
};

// ====================================
// THEME MANAGEMENT
// ====================================

const ThemeManager = {
  init() {
    this.themeBtn = document.getElementById("themeBtn");
    this.themeIcon = document.getElementById("themeIcon");

    // Load saved theme
    const savedTheme = localStorage.getItem("theme") || "dark";
    this.setTheme(savedTheme, false);

    // Event listener
    this.themeBtn?.addEventListener("click", () => this.toggleTheme());

    // Listen to system theme changes
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (!localStorage.getItem("theme")) {
          this.setTheme(e.matches ? "dark" : "light", false);
        }
      });
  },

  toggleTheme() {
    const currentTheme = document.body.classList.contains("light")
      ? "light"
      : "dark";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    this.setTheme(newTheme, true);
  },

  setTheme(theme, save = true) {
    if (theme === "light") {
      document.body.classList.add("light");
      if (this.themeIcon) this.themeIcon.textContent = "☀️";
    } else {
      document.body.classList.remove("light");
      if (this.themeIcon) this.themeIcon.textContent = "🌙";
    }

    if (save) {
      localStorage.setItem("theme", theme);
      this.animateThemeChange();
    }
  },

  animateThemeChange() {
    document.body.style.transition = "background 0.5s ease, color 0.5s ease";
    setTimeout(() => {
      document.body.style.transition = "";
    }, 500);
  },
};

// ====================================
// NAVIGATION
// ====================================

const Navigation = {
  init() {
    this.nav = document.querySelector(".nav");
    this.navLinks = document.querySelectorAll(".nav-link");
    this.sections = document.querySelectorAll("section[id]");

    // Smooth scroll untuk navigation links
    this.navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.getAttribute("href");
        smoothScroll(target);

        // Update active state
        this.updateActiveLink(target);
      });
    });

    // Scroll spy
    window.addEventListener(
      "scroll",
      debounce(() => this.handleScroll(), 100)
    );

    // Initial check
    this.handleScroll();
  },

  handleScroll() {
    // Add shadow on scroll
    if (window.scrollY > 50) {
      this.nav?.classList.add("scrolled");
    } else {
      this.nav?.classList.remove("scrolled");
    }

    // Update active nav link based on scroll position
    let current = "";
    this.sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 100) {
        current = section.getAttribute("id");
      }
    });

    if (current) {
      this.updateActiveLink(`#${current}`);
    }
  },

  updateActiveLink(target) {
    this.navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === target) {
        link.classList.add("active");
      }
    });
  },
};

// ====================================
// PROJECT GRID RENDERER
// Render kartu proyek dari projects-data.js
// ====================================

const ProjectGrid = {
  init() {
    const grid = document.getElementById("projectGrid");
    if (!grid || typeof PROJECT_DATA === "undefined") return;

    // Render semua kartu dari data
    grid.innerHTML = Object.entries(PROJECT_DATA)
      .map(([id, data]) => this.renderCard(id, data))
      .join("");
  },

  renderCard(id, data) {
    // Escape HTML untuk keamanan
    const safe = (str) => String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    return `
      <article
        class="project card"
        data-cat="${safe(data.cat)}"
        data-project-id="${safe(id)}"
        style="cursor:pointer;"
        role="button"
        tabindex="0"
        aria-label="Lihat detail ${safe(data.title)}"
      >
        <div class="thumb">
          <img
            alt="${safe(data.title)}"
            src="${safe(data.cover)}"
            loading="lazy"
            width="400"
            height="300"
          />
          <div class="thumb-overlay"><span>🔍 Lihat Detail</span></div>
        </div>
        <div class="project-info">
          <h3>${safe(data.title)}</h3>
          <p>${safe(data.shortDesc)}</p>
        </div>
      </article>
    `;
  },
};

// ====================================
// PROJECT FILTER
// ====================================

const ProjectFilter = {
  init() {
    this.filterBtns = document.querySelectorAll(".filters .btn");
    // Query ulang setelah ProjectGrid selesai render
    this.projects = document.querySelectorAll(".project");

    this.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => this.filter(btn));
    });
  },

  filter(btn) {
    const filterValue = btn.getAttribute("data-filter");

    // Update active button
    this.filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    // Filter projects with animation
    this.projects.forEach((project, index) => {
      const category = project.getAttribute("data-cat");

      if (filterValue === "all" || category === filterValue) {
        project.classList.remove("hidden");
        // Staggered animation
        setTimeout(() => {
          project.style.opacity = "0";
          project.style.transform = "translateY(20px)";
          setTimeout(() => {
            project.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            project.style.opacity = "1";
            project.style.transform = "translateY(0)";
          }, 50);
        }, index * 50);
      } else {
        project.style.opacity = "0";
        project.style.transform = "translateY(20px)";
        setTimeout(() => {
          project.classList.add("hidden");
        }, 400);
      }
    });

    // Announce to screen readers
    this.announceFilterChange(filterValue);
  },

  announceFilterChange(filter) {
    const visibleCount = Array.from(this.projects).filter(
      (p) => !p.classList.contains("hidden")
    ).length;

    const message =
      filter === "all"
        ? `Menampilkan semua ${visibleCount} proyek`
        : `Menampilkan ${visibleCount} proyek kategori ${filter}`;

    // Create or update live region for screen readers
    let liveRegion = document.getElementById("filter-announce");
    if (!liveRegion) {
      liveRegion = document.createElement("div");
      liveRegion.id = "filter-announce";
      liveRegion.setAttribute("role", "status");
      liveRegion.setAttribute("aria-live", "polite");
      liveRegion.style.position = "absolute";
      liveRegion.style.left = "-10000px";
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = message;
  },
};

// ====================================
// SKILL METERS ANIMATION
// ====================================

const SkillMeters = {
  init() {
    this.meters = document.querySelectorAll(".meter > span");

    // Animate when in viewport
    observeElements(".meter", (meter) => {
      const span = meter.querySelector("span");
      const width = span.getAttribute("data-width");

      setTimeout(() => {
        span.style.width = `${width}%`;
      }, 100);
    });
  },
};

// ====================================
// CERTIFICATE MODAL
// ====================================

const CertificateModal = {
  init() {
    this.modal = document.getElementById("imgModal");
    this.modalImg = document.getElementById("modalImg");
    this.modalTitle = document.getElementById("modal-title");

    // Close on backdrop click
    this.modal?.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modal?.open) {
        this.close();
      }
    });
  },

  open(imageSrc, title = "Lihat Sertifikat") {
    if (!this.modal || !this.modalImg) return;

    this.modalImg.src = imageSrc;
    this.modalImg.alt = title;
    this.modalTitle.textContent = title;
    this.modal.showModal();

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Focus trap
    this.modal.focus();
  },

  close() {
    if (!this.modal) return;

    this.modal.close();
    document.body.style.overflow = "";
    this.modalImg.src = "";
  },
};

// Global functions for modal (dipanggil dari HTML)
window.openModal = (src, title) => CertificateModal.open(src, title);
window.closeModal = () => CertificateModal.close();

// ====================================
// PROJECT DETAIL MODAL
// ====================================
// Data proyek & foto dipisahkan ke file:
//   👉  projects-data.js
// Edit file tersebut untuk menambah/ubah proyek dan foto.


const ProjectModal = {
  currentIndex: 0,
  currentImages: [],

  init() {
    this.modal = document.getElementById("projectModal");
    this.mainImg = document.getElementById("galleryMainImg");
    this.thumbsEl = document.getElementById("galleryThumbs");
    this.counter = document.getElementById("galleryCounter");
    this.prevBtn = document.getElementById("galleryPrev");
    this.nextBtn = document.getElementById("galleryNext");

    // Event: klik kartu proyek
    document.querySelectorAll(".project[data-project-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-project-id");
        this.open(id);
      });
      // Keyboard support
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const id = card.getAttribute("data-project-id");
          this.open(id);
        }
      });
    });

    // Navigasi galeri
    this.prevBtn?.addEventListener("click", () => this.navigate(-1));
    this.nextBtn?.addEventListener("click", () => this.navigate(1));

    // Tutup saat klik backdrop
    this.modal?.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });

    // Keyboard: Escape, Arrow
    document.addEventListener("keydown", (e) => {
      if (!this.modal?.open) return;
      if (e.key === "Escape") this.close();
      if (e.key === "ArrowLeft") this.navigate(-1);
      if (e.key === "ArrowRight") this.navigate(1);
    });
  },

  open(projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data || !this.modal) return;

    // Isi data
    document.getElementById("project-modal-title").textContent = data.title;
    document.getElementById("projectModalBadge").textContent = data.badge;
    document.getElementById("projectModalCategory").textContent = data.category;
    document.getElementById("projectModalTech").textContent = data.tech;
    document.getElementById("projectModalYear").textContent = data.year;
    document.getElementById("projectModalDescTitle").textContent = data.descTitle;
    document.getElementById("projectModalDesc").textContent = data.desc;

    // Features
    const featEl = document.getElementById("projectModalFeatures");
    featEl.innerHTML = data.features
      .map(f => `<span class="project-feature-chip">${f}</span>`)
      .join("");

    // Galeri
    this.currentImages = data.images;
    this.currentIndex = 0;
    this.renderGallery();

    this.modal.showModal();
    document.body.style.overflow = "hidden";
  },

  close() {
    if (!this.modal) return;
    this.modal.close();
    document.body.style.overflow = "";
    // Reset blurred background
    const galleryMain = this.mainImg?.closest(".gallery-main");
    if (galleryMain) galleryMain.style.backgroundImage = "";
  },

  renderGallery() {
    const images = this.currentImages;

    // Thumbnail strip
    this.thumbsEl.innerHTML = images.map((img, i) => `
      <div class="gallery-thumb-item ${i === 0 ? "active" : ""}" data-index="${i}">
        <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      </div>
    `).join("");

    this.thumbsEl.querySelectorAll(".gallery-thumb-item").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const idx = parseInt(thumb.getAttribute("data-index"));
        this.goTo(idx);
      });
    });

    // Sembunyikan nav jika hanya 1 foto
    const showNav = images.length > 1;
    if (this.prevBtn) this.prevBtn.style.display = showNav ? "flex" : "none";
    if (this.nextBtn) this.nextBtn.style.display = showNav ? "flex" : "none";
    if (this.counter) this.counter.style.display = showNav ? "block" : "none";
    if (this.thumbsEl) this.thumbsEl.style.display = showNav ? "flex" : "none";

    this.goTo(0, false);
  },

  goTo(index, animate = true) {
    const images = this.currentImages;
    if (index < 0 || index >= images.length) return;

    const img = this.mainImg;

    const doUpdate = () => {
      this.currentIndex = index;
      img.src = images[index].src;
      img.alt = images[index].alt;
      img.classList.remove("fade-out");

      // Update blurred background — adaptive untuk portrait & landscape
      const galleryMain = img.closest(".gallery-main");
      if (galleryMain) {
        galleryMain.style.backgroundImage = `url(${images[index].src})`;
      }

      // Update counter
      if (this.counter) {
        this.counter.textContent = `${index + 1} / ${images.length}`;
      }

      // Update nav buttons
      if (this.prevBtn) this.prevBtn.disabled = index === 0;
      if (this.nextBtn) this.nextBtn.disabled = index === images.length - 1;

      // Update thumbnails
      this.thumbsEl?.querySelectorAll(".gallery-thumb-item").forEach((t, i) => {
        t.classList.toggle("active", i === index);
      });
    };

    if (animate && img.src) {
      img.classList.add("fade-out");
      setTimeout(doUpdate, 280);
    } else {
      doUpdate();
    }
  },

  navigate(dir) {
    const newIndex = this.currentIndex + dir;
    if (newIndex >= 0 && newIndex < this.currentImages.length) {
      this.goTo(newIndex);
    }
  }
};

window.closeProjectModal = () => ProjectModal.close();


// ====================================
// CONTACT FORM
// ====================================

const ContactForm = {
  init() {
    this.form = document.getElementById("contactForm");
    this.waLink = document.getElementById("waLink");
    this.mailto = document.getElementById("mailto");
    this.waShown = document.getElementById("waShown");

    // Set contact info
    if (this.mailto) {
      this.mailto.href = `mailto:${CONFIG.email}`;
      this.mailto.textContent = CONFIG.email;
    }

    if (this.waShown) {
      this.waShown.href = `https://wa.me/${CONFIG.whatsapp}`;
      this.waShown.textContent = CONFIG.whatsappDisplay;
    }

    // Form submit
    this.form?.addEventListener("submit", (e) => this.handleSubmit(e));

    // Update WhatsApp link on input
    ["nama", "email", "subjek", "pesan"].forEach((fieldName) => {
      const field = this.form?.querySelector(`[name="${fieldName}"]`);
      field?.addEventListener(
        "input",
        debounce(() => this.updateWhatsAppLink(), 300)
      );
    });

    // Initial WhatsApp link
    this.updateWhatsAppLink();
  },

  handleSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);

    // Validate
    if (!this.validateForm(data)) return;

    // Create mailto link
    const subject = encodeURIComponent(data.subjek);
    const body = encodeURIComponent(
      `Halo,\n\n${data.pesan}\n\n---\n${data.nama}\n${data.email}`
    );

    const mailtoLink = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    this.showMessage(
      "Email client dibuka! Silakan kirim email dari aplikasi Anda.",
      "success"
    );

    // Optional: Reset form after delay
    setTimeout(() => {
      this.form.reset();
      this.updateWhatsAppLink();
    }, 2000);
  },

  validateForm(data) {
    const errors = [];

    if (!data.nama || data.nama.trim().length < 2) {
      errors.push("Nama minimal 2 karakter");
    }

    if (!data.email || !this.isValidEmail(data.email)) {
      errors.push("Email tidak valid");
    }

    if (!data.subjek || data.subjek.trim().length < 3) {
      errors.push("Subjek minimal 3 karakter");
    }

    if (!data.pesan || data.pesan.trim().length < 10) {
      errors.push("Pesan minimal 10 karakter");
    }

    if (errors.length > 0) {
      this.showMessage(errors.join("\n"), "error");
      return false;
    }

    return true;
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  updateWhatsAppLink() {
    if (!this.form || !this.waLink) return;

    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);

    let message = "Halo! Saya ingin menghubungi Anda";

    if (data.nama && data.pesan) {
      message = `Halo! Saya ${data.nama}.\n\n${data.pesan}`;
      if (data.email) {
        message += `\n\nEmail: ${data.email}`;
      }
    }

    const encodedMessage = encodeURIComponent(message);
    this.waLink.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodedMessage}`;
  },

  showMessage(message, type = "info") {
    // Create toast notification
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      padding: 16px 24px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-lg);
      z-index: 1000;
      max-width: 400px;
      animation: slideInRight 0.3s ease;
    `;

    // Add icon based on type
    const icons = {
      success: "✅",
      error: "❌",
      warning: "⚠️",
      info: "ℹ️",
    };

    toast.innerHTML = `
      <div style="display: flex; align-items: start; gap: 12px;">
        <span style="font-size: 24px;">${icons[type] || icons.info}</span>
        <div style="flex: 1;">
          <strong style="display: block; margin-bottom: 4px; text-transform: capitalize;">
            ${type}
          </strong>
          <p style="margin: 0; white-space: pre-line; color: var(--muted); font-size: 14px;">
            ${message}
          </p>
        </div>
      </div>
    `;

    document.body.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
      toast.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 5000);

    // Click to close
    toast.addEventListener("click", () => {
      toast.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    });
  },
};

// ====================================
// SCROLL ANIMATIONS
// ====================================

const ScrollAnimations = {
  init() {
    // Animate cards on scroll
    observeElements(".card", (card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      setTimeout(() => {
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 100);
    });

    // Animate section titles
    observeElements(".section-title", (title) => {
      title.style.opacity = "0";
      title.style.transform = "translateX(-30px)";
      setTimeout(() => {
        title.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        title.style.opacity = "1";
        title.style.transform = "translateX(0)";
      }, 100);
    });

    // Parallax effect for hero avatar
    // const avatar = document.querySelector('.avatar');
    // if (avatar) {
    //   window.addEventListener('scroll', debounce(() => {
    //     const scrolled = window.pageYOffset;
    //     const rate = scrolled * 0.3;
    //     avatar.style.transform = `translateY(${rate}px)`;
    //   }, 10));
    // }
  },
};

// ====================================
// PERFORMANCE OPTIMIZATIONS
// ====================================

const Performance = {
  init() {
    // Lazy load images
    this.lazyLoadImages();

    // Prefetch important pages
    this.prefetchLinks();

    // Add loading attribute to iframes if any
    document.querySelectorAll("iframe").forEach((iframe) => {
      iframe.loading = "lazy";
    });
  },

  lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ("loading" in HTMLImageElement.prototype) {
      // Browser supports native lazy loading
      return;
    }

    // Fallback for older browsers
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  },

  prefetchLinks() {
    // Prefetch important external resources
    const importantLinks = [
      "https://github.com/muhammadnaufal",
      "https://linkedin.com/in/muhammadnaufal",
    ];

    importantLinks.forEach((href) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = href;
      document.head.appendChild(link);
    });
  },
};

// ====================================
// EASTER EGGS & FUN FEATURES
// ====================================

const EasterEggs = {
  init() {
    // Konami code easter egg
    this.konamiCode();

    // Console message for developers
    this.consoleMessage();

    // Fun cursor effect on logo
    this.logoEffect();
  },

  konamiCode() {
    const code = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    let position = 0;

    document.addEventListener("keydown", (e) => {
      if (e.keyCode === code[position]) {
        position++;
        if (position === code.length) {
          this.activateEasterEgg();
          position = 0;
        }
      } else {
        position = 0;
      }
    });
  },

  activateEasterEgg() {
    // Add fun animation
    document.body.style.animation = "rainbow 2s ease infinite";

    // Show message
    alert("🎉 Selamat! Anda menemukan easter egg! 🎉");

    // Add rainbow animation to CSS if not exists
    if (!document.querySelector("#rainbow-style")) {
      const style = document.createElement("style");
      style.id = "rainbow-style";
      style.textContent = `
        @keyframes rainbow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }

    // Remove after 3 seconds
    setTimeout(() => {
      document.body.style.animation = "";
    }, 3000);
  },

  consoleMessage() {
    const styles = [
      "color: #6c8cff",
      "font-size: 16px",
      "font-weight: bold",
      "text-shadow: 2px 2px 4px rgba(108, 140, 255, 0.3)",
    ].join(";");

    console.log("%c👋 Halo Developer!", styles);
    console.log(
      "%cTertarik dengan kode ini? Mari berkolaborasi!",
      "color: #5be4ff; font-size: 14px;"
    );
    console.log(
      "%c📧 Hubungi: " + CONFIG.email,
      "color: #36d399; font-size: 12px;"
    );
    console.log(
      "%c💡 Tip: Coba tekan ↑↑↓↓←→←→BA",
      "color: #fbbf24; font-size: 12px; font-style: italic;"
    );
  },

  logoEffect() {
    const logo = document.querySelector(".brand .logo");
    if (!logo) return;

    let clicks = 0;
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      clicks++;

      if (clicks >= 5) {
        logo.style.transform = "rotate(1080deg) scale(1.5)";
        setTimeout(() => {
          logo.style.transform = "";
          clicks = 0;
        }, 1000);
      }
    });
  },
};

// ====================================
// ACCESSIBILITY ENHANCEMENTS
// ====================================

const Accessibility = {
  init() {
    // Skip to main content link
    this.addSkipLink();

    // Keyboard navigation hints
    this.keyboardHints();

    // Focus visible management
    this.manageFocusVisible();
  },

  addSkipLink() {
    const skipLink = document.createElement("a");
    skipLink.href = "#main";
    skipLink.textContent = "Lewati ke konten utama";
    skipLink.className = "skip-link";
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 0;
      background: var(--brand);
      color: white;
      padding: 8px 16px;
      text-decoration: none;
      border-radius: 0 0 4px 0;
      z-index: 100;
      transition: top 0.3s;
    `;

    skipLink.addEventListener("focus", () => {
      skipLink.style.top = "0";
    });

    skipLink.addEventListener("blur", () => {
      skipLink.style.top = "-40px";
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add id to main if not exists
    const main = document.querySelector("main");
    if (main && !main.id) {
      main.id = "main";
    }
  },

  keyboardHints() {
    // Show hint when user starts using keyboard
    let keyboardUser = false;

    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !keyboardUser) {
        keyboardUser = true;
        document.body.classList.add("keyboard-user");
      }
    });

    document.addEventListener("mousedown", () => {
      keyboardUser = false;
      document.body.classList.remove("keyboard-user");
    });
  },

  manageFocusVisible() {
    // Better focus management
    const style = document.createElement("style");
    style.textContent = `
      .keyboard-user *:focus {
        outline: 2px solid var(--brand) !important;
        outline-offset: 2px !important;
      }
      
      body:not(.keyboard-user) *:focus {
        outline: none;
      }
    `;
    document.head.appendChild(style);
  },
};

// ====================================
// FOOTER YEAR
// ====================================

const updateYear = () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
};

// ====================================
// INITIALIZATION
// ====================================

const init = () => {
  console.log("🚀 Initializing portfolio...");

  // Update year in footer
  updateYear();

  // Helper: init modul dengan aman agar 1 error tidak blokir modul lain
  const safeInit = (name, fn) => {
    try {
      fn();
    } catch (err) {
      console.warn(`⚠️ Module [${name}] failed:`, err.message);
    }
  };

  // ThemeManager SELALU dijalankan pertama — paling penting
  safeInit("ThemeManager",    () => ThemeManager.init());
  safeInit("Navigation",      () => Navigation.init());
  safeInit("ProjectGrid",     () => ProjectGrid.init());
  safeInit("ProjectFilter",   () => ProjectFilter.init());
  safeInit("SkillMeters",     () => SkillMeters.init());
  safeInit("CertificateModal",() => CertificateModal.init());
  safeInit("ProjectModal",    () => ProjectModal.init());
  safeInit("ContactForm",     () => ContactForm.init());
  safeInit("ScrollAnimations",() => ScrollAnimations.init());
  safeInit("Performance",     () => Performance.init());
  safeInit("EasterEggs",      () => EasterEggs.init());
  safeInit("Accessibility",   () => Accessibility.init());

  console.log("✅ Portfolio initialized successfully!");
};
};

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// Handle page visibility changes
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    console.log("👋 Welcome back!");
  }
});

// Service Worker registration (optional - untuk PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // Uncomment jika Anda ingin menambahkan PWA support
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('✅ Service Worker registered'))
    //   .catch(err => console.log('❌ Service Worker registration failed'));
  });
}
