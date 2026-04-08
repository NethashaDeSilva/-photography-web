// ===== LOADER =====
      window.addEventListener("load", () => {
        setTimeout(() => {
          document.getElementById("loader").classList.add("hidden");
        }, 1200);
      });

      function openLightbox(src) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

      // ===== STICKY NAV =====
      const navbar = document.getElementById("navbar");
      window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
        // Scroll to top button
        const btn = document.getElementById("scrollTop");
        if (window.scrollY > 400) btn.classList.add("visible");
        else btn.classList.remove("visible");
      });

      // ===== MOBILE MENU =====
      function toggleMobileMenu() {
        document.getElementById("mobileMenu").classList.toggle("open");
        document.getElementById("hamburger").classList.toggle("active");
      }
      function closeMobileMenu() {
        document.getElementById("mobileMenu").classList.remove("open");
        document.getElementById("hamburger").classList.remove("active");
      }

      // ===== SCROLL REVEAL =====
      const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, 100);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
      revealElements.forEach(el => observer.observe(el));

      // ===== PORTFOLIO FILTER =====
      const filterBtns = document.querySelectorAll(".filter__btn");
      const portfolioItems = document.querySelectorAll(".portfolio__item");
      filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          filterBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const filter = btn.dataset.filter;
          portfolioItems.forEach(item => {
            if (filter === "all" || item.dataset.category === filter) {
              item.style.display = "block";
            } else {
              item.style.display = "none";
            }
          });
        });
      });

      // ===== LIGHTBOX =====
      portfolioItems.forEach(item => {
        item.addEventListener("click", () => {
          const img = item.querySelector("img");
          if (img) {
            document.getElementById("lightbox-img").src = img.src;
            document.getElementById("lightbox").classList.add("open");
          }
        });
      });
      function closeLightbox() {
        document.getElementById("lightbox").classList.remove("open");
      }
      document.getElementById("lightbox").addEventListener("click", (e) => {
        if (e.target === document.getElementById("lightbox")) closeLightbox();
      });

      // ===== STATS COUNTER =====
      const statNumbers = document.querySelectorAll(".stats__item h3");
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = entry.target;
            const finalText = target.textContent;
            const finalNum = parseInt(finalText);
            let current = 0;
            const increment = finalNum / 40;
            const suffix = finalText.replace(/[0-9]/g, "");
            const timer = setInterval(() => {
              current += increment;
              if (current >= finalNum) {
                current = finalNum;
                clearInterval(timer);
              }
              target.textContent = Math.floor(current) + suffix;
            }, 40);
            statsObserver.unobserve(target);
          }
        });
      }, { threshold: 0.5 });
      statNumbers.forEach(el => statsObserver.observe(el));

      // ===== BTS PLAY BUTTON =====
      document.querySelector(".bts__play").addEventListener("click", () => {
        document.getElementById("btsVideo").style.display = "block";
      });