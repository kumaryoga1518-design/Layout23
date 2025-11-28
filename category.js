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




    document.querySelectorAll('.dropdown-btn').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const content = document.getElementById(targetId);
    content.style.display = content.style.display === 'block' ? 'none' : 'block';
  });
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