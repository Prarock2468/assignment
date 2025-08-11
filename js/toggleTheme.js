const THEME_KEY = "theme-preference";
const root = document.body;

function applyTheme(theme) {
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.add("light");
    root.classList.remove("dark");
  }
  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const current = root.classList.contains("dark") ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark");
}

// On page load
(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);

  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
})();

// video paly and pouse JS

function toggleVideo() {
  const playIcon = document.getElementById("playIcon");
  const video = document.getElementById("myVideo");

  if (video.paused) {
    video.play();
    playIcon.classList.add("playvideo");
    playIcon.classList.remove("pousevideo");
  } else {
    video.pause();
    playIcon.classList.remove("playvideo");
    playIcon.classList.add("pousevideo");
  }
}

//  on scroll add class JS

window.addEventListener("scroll", function () {
  const header = document.getElementById("fixedHeader");

  if (window.scrollY > 50) {
    // 50px scroll hone par
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// menu js
document.querySelectorAll(".hasSubmenu").forEach((menuItem) => {
  menuItem.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation(); // click bubble na ho window pe

    document.querySelectorAll(".hasSubmenu").forEach((item) => {
      if (item !== menuItem) {
        item.classList.remove("show");
      }
    });

    menuItem.classList.toggle("show");
  });
});

// outside click close
document.addEventListener("click", function () {
  document.querySelectorAll(".hasSubmenu").forEach((item) => {
    item.classList.remove("show");
  });
});


