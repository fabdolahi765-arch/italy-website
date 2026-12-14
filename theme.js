const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const scrollTopBtn = document.getElementById("scrollTopBtn");

if (themeToggleBtn) {
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        themeToggleBtn.textContent = "☀️"; 
    }

    themeToggleBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode"); 
        
        if (body.classList.contains("dark-mode")) {
            themeToggleBtn.textContent = "☀️"; 
            localStorage.setItem("theme", "dark"); 
        } else {
            themeToggleBtn.textContent = "🌙"; 
            localStorage.setItem("theme", "light"); 
        }
    });
}

if (scrollTopBtn) {
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    };

    scrollTopBtn.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}