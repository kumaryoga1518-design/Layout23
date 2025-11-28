 // Mobile drawer toggle
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');

    hamburger.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close drawer when clicking outside (optional UX nicety)
    document.addEventListener('click', (e) => {
      const withinNav = e.target.closest('.nav');
      if (!withinNav && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // Optional: sync to system theme changes live (prefers-color-scheme)
    const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
    mediaDark.addEventListener?.('change', () => {
      // CSS handles animation swap; this forces a slight reflow to restart animation cleanly
      const logo = document.querySelector('.logo');
      logo.style.animation = 'none';
      // next frame
      requestAnimationFrame(() => {
        logo.style.animation = '';
      });
    });
 function explore() {
      alert("Explore button clicked!");
      // You can redirect or open a modal here
    }

    function enquiry() {
      alert("Enquiry button clicked!");
      // You can open a contact form or redirect here
    }


      // Simple fade-in animation
    document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".card").forEach((card, i) => {
        card.style.opacity = 0;
        setTimeout(() => {
          card.style.transition = "opacity 0.6s ease";
          card.style.opacity = 1;
        }, i * 150);
      });
    });



      function toggleHeart(el) {
      el.classList.toggle('active');
      el.style.background = el.classList.contains('active') ? '#ffe6e6' : 'rgba(255,255,255,0.9)';
    }




      // Simple accessible accordion
    const items = document.querySelectorAll("[data-accordion]");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      const panel = item.querySelector(".faq-answer");

      btn.addEventListener("click", () => {
        const isOpen = item.hasAttribute("open");

        // Close others (optional; comment out if multiple open allowed)
        items.forEach(i => {
          i.removeAttribute("open");
          const b = i.querySelector(".faq-question");
          const p = i.querySelector(".faq-answer");
          b.setAttribute("aria-expanded", "false");
          p.style.maxHeight = null;
        });

        // Toggle current
        if (!isOpen) {
          item.setAttribute("open", "");
          btn.setAttribute("aria-expanded", "true");
        } else {
          item.removeAttribute("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });

      // Allow keyboard toggle via Enter/Space already handled by button
    });


    const profileToggle = document.getElementById("profileToggle");
const dropdownMenu = document.getElementById("dropdownMenu");

profileToggle.addEventListener("click", () => {
  const isVisible = dropdownMenu.style.display === "block";
  dropdownMenu.style.display = isVisible ? "none" : "block";
  dropdownMenu.setAttribute("aria-hidden", isVisible);
});

// Optional: close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!profileToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.style.display = "none";
    dropdownMenu.setAttribute("aria-hidden", "true");
  }
});