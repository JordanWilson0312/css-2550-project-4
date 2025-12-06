function showSection(id) {
  const sections = document.querySelectorAll("main section");
  sections.forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

const themeToggle = document.getElementById("themeToggle");
let themeLink = null;

themeToggle.addEventListener("click", () => {
  if (!themeLink) {
    themeLink = document.createElement("link");
    themeLink.rel = "stylesheet";
    themeLink.href = "css/light.css";
    themeLink.id = "lightTheme";
    document.head.appendChild(themeLink);
    themeToggle.textContent = "Dark Mode";
    themeToggle.setAttribute("aria-pressed", "true");
  } else {
    themeLink.remove();
    themeLink = null;
    themeToggle.textContent = "Light Mode";
    themeToggle.setAttribute("aria-pressed", "false");
  }
});

