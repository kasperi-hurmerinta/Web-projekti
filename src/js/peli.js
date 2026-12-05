const API_URL = "http://localhost:5000/api";

function StartIntro() {

    const newgame_intro = localStorage.getItem("newGame") === "true";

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
            intro.classList.add("is-running");
        }
    }

    if (newgame_intro) {
        showIntro();
    } else {
        intro.classList.add("is-running");
    }
}

function randomMessages() {
    const messagesNPC = [
        "Tervetuloa lentokentälle!",
        "Onpa tänään hieno lentosää!",
        "Oletko lähdössä pitkälle matkalle?",
        "Muista tarkistaa lentolippusi!",
        "Tiedätkö jo seuraavan määränpääsi?",
        "Täällä on tänään tavallista enemmän matkustajia.",
        "Toivottavasti matkasi sujuu hyvin!",
        "Olen aina halunnut matkustaa maailman ympäri.",
        "Tiesitkö, että lentokone voi lentää yli 900 km/h?",
        "Älä unohda matkatavaroitasi!",
        "Kuulin, että seuraavassa kohteessa on hienot maisemat.",
        "Onko sinulla jo tarpeeksi pisteitä?",
        "Minä en koskaan kyllästy lentokoneiden katseluun.",
        "Muista vastata tietovisaan oikein!",
        "Tämä on varmasti yksi elämäsi parhaista matkoista.",
        "Oletko valmis seuraavaan seikkailuun?",
        "Toivottavasti et pelkää korkeita paikkoja!",
        "Lentokentällä tapahtuu aina jotain mielenkiintoista.",
        "Minne matka seuraavaksi?",
        "Pidä hauskaa matkallasi!"
    ];

    const person = document.querySelectorAll(".person");

    for (let i = 0; i < person.length; i++) {
        let randomMessage = Math.floor(Math.random() * messagesNPC.length);
        person[i].dataset.say = messagesNPC[randomMessage];

    }

}



const POINTS_PER_RIGHT_ANSWER = 10;
const QUESTIONS_PER_QUIZ = 3;

const PINHOLE_BLACK_AT = 1150;

let questionBank = [];
let lastThemeName = null;
const usedQuestions = new Set();

function loadQuestions() {
    if (typeof QUESTION_BANK === "undefined") {
        console.error("Could not load questions: data/questions.js is missing");
        return;
    }
    questionBank = QUESTION_BANK.themes;
}

function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function pickQuiz() {
    if (questionBank.length === 0) return null;

    const themes = questionBank.length > 1
        ? questionBank.filter((theme) => theme.name !== lastThemeName)
        : questionBank;
    const theme = themes[Math.floor(Math.random() * themes.length)];
    lastThemeName = theme.name;

    let unused = theme.questions.filter((question) => !usedQuestions.has(question.q));
    if (unused.length < QUESTIONS_PER_QUIZ) {
        theme.questions.forEach((question) => usedQuestions.delete(question.q));
        unused = theme.questions;
    }

    const questions = shuffle(unused).slice(0, QUESTIONS_PER_QUIZ).map((question) => {
        usedQuestions.add(question.q);
        const answers = shuffle([question.correct, ...question.wrong]);
        return { q: question.q, answers, right: answers.indexOf(question.correct) };
    });

    return { theme: theme.name, questions };
}

let points = 0;
let quizBusy = false;

function playPinholeTransition(whenBlack) {
    const transition = document.querySelector(".screen-transition");
    transition.classList.remove("is-playing");
    void transition.offsetWidth;
    transition.classList.add("is-playing");
    transition.addEventListener("animationend", () => transition.classList.remove("is-playing"), { once: true });
    setTimeout(whenBlack, PINHOLE_BLACK_AT);
}

async function addPoints(amount) {
    points += amount;
    document.getElementById("piste").textContent = points;

    if (!playerId) return;
    try {
        await fetch(`${API_URL}/player/${playerId}/addPoints`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ points: amount })
        });
    } catch (error) {
        console.error("Could not update points:", error);
    }
}

function startQuiz(button) {
    if (quizBusy || button.classList.contains("is-done")) return;
    const quizData = pickQuiz();
    if (!quizData) return;
    const { theme, questions } = quizData;
    quizBusy = true;

    const quiz = document.getElementById("quiz");
    const progressText = document.getElementById("quiz-progress");
    const questionText = document.getElementById("quiz-question");
    const answerButtons = quiz.querySelectorAll(".answer_options button");
    let current = 0;
    let rightCount = 0;

    function showQuestion() {
        const question = questions[current];
        progressText.textContent = `${theme} · Kysymys ${current + 1}/${QUESTIONS_PER_QUIZ}`;
        questionText.textContent = question.q;
        answerButtons.forEach((answerButton, i) => {
            answerButton.textContent = question.answers[i];
            answerButton.classList.remove("is-right", "is-wrong");
            answerButton.disabled = false;
        });
    }

    function answer(event) {
        const chosen = Array.from(answerButtons).indexOf(event.currentTarget);
        const question = questions[current];

        answerButtons.forEach((answerButton) => (answerButton.disabled = true));
        answerButtons[question.right].classList.add("is-right");
        if (chosen === question.right) {
            rightCount++;
            addPoints(POINTS_PER_RIGHT_ANSWER);
        } else {
            answerButtons[chosen].classList.add("is-wrong");
        }

        current++;
        setTimeout(current < QUESTIONS_PER_QUIZ ? showQuestion : endQuiz, 1200);
    }

    function endQuiz() {
        progressText.textContent = "Valmis!";
        questionText.textContent =
            `Sait ${rightCount}/${QUESTIONS_PER_QUIZ} oikein: +${rightCount * POINTS_PER_RIGHT_ANSWER} pistettä`;
        answerButtons.forEach((answerButton) => answerButton.removeEventListener("click", answer));

        setTimeout(() => {
            playPinholeTransition(() => {
                quiz.hidden = true;
                button.classList.add("is-done");
                button.blur();
                quizBusy = false;
            });
        }, 1800);
    }

    answerButtons.forEach((answerButton) => answerButton.addEventListener("click", answer));

    playPinholeTransition(() => {
        showQuestion();
        quiz.hidden = false;
    });
}

function setupAirportButtons() {
    document.querySelectorAll(".airport .clickable").forEach((button) => {
        if (button.id === "plane-ground") {
            button.addEventListener("click", nextAirport);
        } else {
            button.addEventListener("click", () => startQuiz(button));
        }
    });
}

const FLIGHT_TIME = 3000;

const playerId = new URLSearchParams(window.location.search).get("player")
    || localStorage.getItem("playerId");
if (playerId) localStorage.setItem("playerId", playerId);

function airportLabel(airport) {
    return `${airport.municipality}, ${airport.country}`;
}

async function loadPlayer() {
    if (!playerId) return;
    try {
        const playerResponse = await fetch(`${API_URL}/player/${playerId}`);
        if (!playerResponse.ok) return;
        const player = await playerResponse.json();

        points = player.pisteet || 0;
        document.getElementById("piste").textContent = points;

        const airportResponse = await fetch(`${API_URL}/airport/${player.location}`);
        if (airportResponse.ok) {
            document.getElementById("airport-sign").textContent = airportLabel(await airportResponse.json());
        }
    } catch (error) {
        console.error("Could not load player:", error);
    }
}

async function nextAirport() {
    const airplane = document.getElementById("plane-ground");
    if (quizBusy) return;

    if (!playerId) {
        airplane.dataset.say = "Luo ensin pelaaja (Uusi peli)!";
        return;
    }

    quizBusy = true;
    let flight;
    try {
        const response = await fetch(`${API_URL}/player/${playerId}/fly`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pisteet: points }),
        });
        flight = await response.json();

        if (!response.ok) {
            if (flight.finished) {
                showEnding();
                return;
            }
            airplane.dataset.say = "Lento peruttu: " + flight.error;
            quizBusy = false;
            return;
        }
    } catch (error) {
        console.error("Flight failed:", error);
        airplane.dataset.say = "Ei yhteyttä palvelimeen!";
        quizBusy = false;
        return;
    }

    const flightScene = document.getElementById("flight");
    document.getElementById("flight-text").textContent =
        `${flight.from.municipality} → ${flight.to.municipality}`;

    playPinholeTransition(() => {
        flightScene.hidden = false;

        setTimeout(() => {
            playPinholeTransition(() => {
                flightScene.hidden = true;
                document.getElementById("airport-sign").textContent = airportLabel(flight.to);

                document.querySelectorAll(".airport .clickable").forEach((button) => {
                    button.classList.remove("is-done");
                    button.blur();
                });
                if (flight.is_last) airplane.dataset.say = "Viimeinen kenttä! Klikkaa lopettaaksesi pelin.";

                quizBusy = false;
            });
        }, FLIGHT_TIME);
    });
}

const WIN_POINTS = 150;

function showEnding() {
    quizBusy = true;
    const won = points >= WIN_POINTS;
    const ending = document.getElementById(won ? "ending-win" : "ending-lose");
    ending.querySelector(".ending-score").textContent = `Pisteesi: ${points} / ${WIN_POINTS}`;

    playPinholeTransition(() => {
        document.getElementById("piste").hidden = true;
        ending.hidden = false;
        localStorage.removeItem("playerId");
    });
}

window.addEventListener("load", StartIntro);
window.addEventListener("load", setupAirportButtons);
window.addEventListener("load", loadPlayer);
window.addEventListener("load", loadQuestions);
window.addEventListener("load", randomMessages);
