// Highlight active link
const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.borderBottom = "2px solid #38bdf8";
    }
});

// Dark/Light Toggle
function toggleMode() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        document.body.style.backgroundColor = "#f5f7fa";
        document.body.style.color = "#111827";
        document.querySelector(".toggle-btn").innerText = "Dark Mode";
    } else {
        document.body.style.backgroundColor = "#0f172a";
        document.body.style.color = "#e2e8f0";
        document.querySelector(".toggle-btn").innerText = "Light Mode";
    }
}