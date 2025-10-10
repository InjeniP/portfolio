document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("theme-toggle");
  let darkMode = false;

  toggle.addEventListener("click", () => {
    darkMode = !darkMode;

    if (darkMode) {
      document.documentElement.style.setProperty("--bg-color", "#1e1e1e");
      document.documentElement.style.setProperty("--text-color", "#f0f0f0");
      document.documentElement.style.setProperty("--box-bg", "#2c2c2c");
      document.documentElement.style.setProperty("--accent-color", "#00bcd4");
      toggle.textContent = "Light Mode";
    } else {
      document.documentElement.style.setProperty("--bg-color", "#f5f7fa");
      document.documentElement.style.setProperty("--text-color", "#333");
      document.documentElement.style.setProperty("--box-bg", "#fff");
      document.documentElement.style.setProperty("--accent-color", "#0077cc");
      toggle.textContent = "Dark Mode";
    }
  });
});