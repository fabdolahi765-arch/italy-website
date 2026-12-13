(function() {
    // ==========================================
    // ۱. کدهای حالت شب (Dark Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    const body = document.body;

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

    // ==========================================
    // ۲. کدهای دکمه برگشت به بالا (Scroll to Top)
    // ==========================================
    const scrollTopBtn = document.getElementById("scrollTopBtn");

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

    // ==========================================
    // ۳. کدهای نظر سنجی (Poll)
    // ==========================================
    const pollOptions = document.getElementById("poll-options");
    const pollResults = document.getElementById("poll-results");
    const pollBtns = document.querySelectorAll(".poll-btn");

    let pollData = JSON.parse(localStorage.getItem("italyPoll")) || {
        pizza: 45,
        pasta: 30,
        lasagna: 15,
        gelato: 25
    };

    function showResults() {
        if (!pollOptions || !pollResults) return; 
        
        pollOptions.style.display = "none"; 
        pollResults.style.display = "block"; 
        pollResults.innerHTML = ""; 

        const totalVotes = Object.values(pollData).reduce((a, b) => a + b, 0);

        for (let food in pollData) {
            let votes = pollData[food];
            let percentage = Math.round((votes / totalVotes) * 100);
            
            pollResults.innerHTML += `
                <div class="result-bar">
                    <div class="result-label">
                        <span>${food.charAt(0).toUpperCase() + food.slice(1)}</span>
                        <span>${percentage}%</span>
                    </div>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }
    }

    if (localStorage.getItem("hasVoted")) {
        showResults();
    }

    pollBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const selectedFood = this.getAttribute("data-food");
            
            if (!localStorage.getItem("hasVoted")) {
                pollData[selectedFood] += 1; 
                localStorage.setItem("italyPoll", JSON.stringify(pollData)); 
                localStorage.setItem("hasVoted", "true"); 
                showResults(); 
            } else {
                alert("You have already voted!");
            }
        });
    });
})();