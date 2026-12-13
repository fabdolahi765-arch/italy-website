const universities = {
    bologna: {
        name: "University of Bologna",
        image: "Bologna.jpg", 
        description: "The oldest university in continuous operation in the world, founded in 1088.",
        details: `
            <h3>📜 History</h3>
            <p>Founded in 1088, it is known as the "mother of all universities." It began as a student-run guild and was the first institution to use the term "universitas".</p>
            
            <h3>👨‍🏫 Famous Professors</h3>
            <ul>
                <li><strong>Irnerius:</strong> A famous jurist who founded the school of Glossators.</li>
                <li><strong>Ulisse Aldrovandi:</strong> A renowned naturalist and botanist.</li>
            </ul>

            <h3>🎓 Notable Alumni (Top Students)</h3>
            <ul>
                <li><strong>Dante Alighieri:</strong> The famous poet who wrote "The Divine Comedy".</li>
                <li><strong>Petrarch:</strong> One of the most important poets of the Renaissance.</li>
                <li><strong>Nicolaus Copernicus:</strong> The astronomer who discovered that the Earth revolves around the Sun.</li>
                <li><strong>Guglielmo Marconi:</strong> The inventor of the radio and a Nobel Prize winner.</li>
            </ul>

            <h3>🏛️ Important Events</h3>
            <p>In the 12th century, students hired professors and controlled their salaries. If a professor missed a class, they were fined!</p>
        `
    },
    sapienza: {
        name: "Sapienza University of Rome",
        image: "Sapienza.jpg", 
        description: "Founded in 1303, it is one of the largest and most prestigious universities in Europe.",
        details: `
            <h3>📜 History</h3>
            <p>Founded by Pope Boniface VIII in 1303. It was initially established to compete with the University of Bologna. Today, it has over 110,000 students.</p>
            
            <h3>👨‍🏫 Famous Professors</h3>
            <ul>
                <li><strong>Enrico Fermi:</strong> One of the greatest physicists of the 20th century (Nobel Prize winner).</li>
                <li><strong>Maria Montessori:</strong> Famous physician and educator who created the Montessori method.</li>
                <li><strong>Giuseppe Levi:</strong> A prominent anatomist and histologist.</li>
            </ul>

            <h3>🎓 Notable Alumni (Top Students)</h3>
            <ul>
                <li><strong>Umberto Eco:</strong> A world-famous writer and philosopher.</li>
                <li><strong>Bernardo Bertolucci:</strong> An Academy Award-winning film director.</li>
                <li><strong>Mario Draghi:</strong> Former Prime Minister of Italy and President of the European Central Bank.</li>
            </ul>

            <h3>🏛️ Important Events</h3>
            <p>In 2021, a team from Sapienza won a major international competition for designing a new space station module. It is also the largest university in Europe by enrollment.</p>
        `
    },
    polimi: {
        name: "Politecnico di Milano",
        image: "Polimi.jpg", 
        description: "The largest technical university in Italy, specializing in engineering, architecture, and industrial design.",
        details: `
            <h3>📜 History</h3>
            <p>Founded in 1863 by a group of scholars and entrepreneurs. It was created to provide high-level education in engineering and architecture to support Italy's industrialization.</p>
            
            <h3>👨‍🏫 Famous Professors</h3>
            <ul>
                <li><strong>Giulio Natta:</strong> Received the Nobel Prize in Chemistry in 1963 for his work on polymers.</li>
                <li><strong>Gio Ponti:</strong> A famous architect and designer who taught at the university.</li>
            </ul>

            <h3>🎓 Notable Alumni (Top Students)</h3>
            <ul>
                <li><strong>Renzo Piano:</strong> A world-renowned architect (designed the Centre Pompidou and The Shard).</li>
                <li><strong>Giovanni Caprara:</strong> Famous for his work in aerospace engineering.</li>
            </ul>

            <h3>🏛️ Important Events</h3>
            <p>Politecnico di Milano is consistently ranked as the #1 university in Italy for engineering and design. Its students regularly win international design awards (like the Golden Compass).</p>
        `
    }
};

const params = new URLSearchParams(window.location.search);
const selectedUni = params.get("uni");
const uni = universities[selectedUni];

if (uni) {
    document.getElementById("uni-name").textContent = uni.name;
    document.getElementById("uni-description").textContent = uni.description;
    document.getElementById("uni-details").innerHTML = uni.details;
    
    const imgElement = document.getElementById("uni-image");
    imgElement.src = uni.image;
    imgElement.onerror = function() {
        this.src = uni.image.toLowerCase(); 
    };
}