document.getElementById("new-game-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const screen_name = document.getElementById("screen_name").value;

    try {
        const response = await fetch("http://localhost:5000/api/players");
        const players = await response.json();

        if (!response.ok) {
            throw new Error("Failed to fetch players");
        }

        let oikea_pelaaja = "";

        for (let i = 0; i < players.length; i++) {
            if (players[i].screen_name === screen_name) {
                oikea_pelaaja = players[i];
                break;
            }
        }

        if (oikea_pelaaja === "") {
            throw new Error("Didn't find player");
        }

        const playerResponse = await fetch(`http://localhost:5000/api/player/${oikea_pelaaja.id}`);
        const data = await playerResponse.json();

        if (!playerResponse.ok) {
            throw new Error(data.error || "Failed to load player");
        }

        localStorage.setItem("playerId", data.id);
        localStorage.setItem("newGame", "false")
        window.location.assign("peli.html?player=" + encodeURIComponent(data.id));

    } catch (error) {
        console.error("Failed to load player", error);
        alert(error.message);
    }
});