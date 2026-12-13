const visas = {
    work: {
        name: "Work Visa",
        image: "work.jpg", // اگه عکس داری بذار، یا فعلاً خالی بذار
        description: "For those who have a job offer from an Italian employer.",
        details: `
            <h3>📜 Requirements:</h3>
            <ul>
                <li>A valid job offer from an Italian company.</li>
                <li>Employer must apply for a work permit (Nulla Osta).</li>
            </ul>
            <h3>🏛️ Important Info:</h3>
            <p>The Decreto Flussi is a yearly quota system that allows a specific number of foreign workers to enter Italy.</p>
        `
    },
    study: {
        name: "Study Visa",
        image: "study.jpg", 
        description: "For students who want to study at an Italian university or language school.",
        details: `
            <h3>📜 Requirements:</h3>
            <ul>
                <li>Acceptance letter from an Italian university.</li>
                <li>Proof of financial funds (around €6,000 per year).</li>
                <li>Language proficiency (Italian or English).</li>
            </ul>
            <h3>🏛️ Important Info:</h3>
            <p>Students can work up to 20 hours per week while studying in Italy.</p>
        `
    },
    investor: {
        name: "Investor Visa",
        image: "investor.jpg", 
        description: "For wealthy individuals who want to invest in the Italian economy.",
        details: `
            <h3>📜 Requirements:</h3>
            <ul>
                <li>Invest at least €500,000 in an Italian startup.</li>
                <li>Or invest €1,000,000 in a philanthropic project.</li>
            </ul>
            <h3>🏛️ Important Info:</h3>
            <p>This visa grants a 2-year residence permit, which can be renewed.</p>
        `
    },
    family: {
        name: "Family Reunification",
        image: "family.jpg", 
        description: "For family members of Italian citizens or legal residents.",
        details: `
            <h3>📜 Requirements:</h3>
            <ul>
                <li>Proof of family relationship.</li>
                <li>The person in Italy must have a minimum income.</li>
                <li>Suitable housing for the family.</li>
            </ul>
            <h3>🏛️ Important Info:</h3>
            <p>This is one of the most common ways to move to Italy if you already have family living there.</p>
        `
    }
};

// کدهای جادویی برای خوندن نوع ویزا از URL (با اصلاح حروف بزرگ/کوچیک)
const params = new URLSearchParams(window.location.search);
const selectedVisa = params.get("type")?.toLowerCase(); // این خط حروف بزرگ رو کوچیک میکنه
const visa = visas[selectedVisa];

if (visa) {
    document.getElementById("visa-name").textContent = visa.name;
    document.getElementById("visa-description").textContent = visa.description;
    document.getElementById("visa-details").innerHTML = visa.details;
    
    const imgElement = document.getElementById("visa-image");
    imgElement.src = visa.image;
    imgElement.onerror = function() {
        this.src = visa.image.toLowerCase(); 
    };
}