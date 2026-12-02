function StartIntro() {
    const messages = [
    "Uhhh... Päätä jomottaa kuin joku löisi sitä vasaralla.",
    "Avaat silmäsi. Makaat kovalla penkillä keskellä lentokenttää!",
    "Missä minä olen? Kädessäsi on viinapullo.",
    "Minulla on kiire, pitää äkkiä päästä lennolle! Portti sulkeutuu 13 minuutin päästä.",
    "Nyt pitää mennä!"
    ];

    let currentMessage = 0;
    const intro = document.querySelector(".game-intro");
    const textElement = document.getElementById("intro-text");

    function showIntro() {
        if (currentMessage < messages.length) {
            textElement.textContent = messages[currentMessage];
            currentMessage++;

            setTimeout(showIntro, 3500);
        } else {
            // All animations (run, pinhole, airport) are in peli.css and
            // start from this one class.
            intro.classList.add("is-running");
        }
    }

    showIntro();
}

function mission_logic() {

    const valitse_henkilot = document.querySelectorAll(".person");

    for (let i = 0; i < valitse_henkilot.length; i++) {
        valitse_henkilot[i].addEventListener("click", start_mission);
    }

    function start_mission() {
        console.log("Testi");
    }
}

window.addEventListener("load", StartIntro);


mission_logic();





