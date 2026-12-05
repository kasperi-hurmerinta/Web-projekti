document.getElementById("new-game-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const screen_name = document.getElementById("screen_name").value;

    try {
        const response = await fetch("http://localhost:5000/api/players");
        const players = await response.json();

        if (!response.ok) {
            throw new Error("Failed to fetch players");
        }

        let player = null;

        for (let i = 0; i < players.length; i++) {
            if (players[i].screen_name === screen_name) {
                player = players[i];
                break;
            }
        }

        if (!player) {
            throw new Error("Didn't find player");
        }

        localStorage.setItem("playerId", player.id);
        localStorage.setItem("newGame", "false")
        window.location.assign("peli.html");

    } catch (error) {
        console.error("Failed to load player", error);
        alert(error.message);
    }
});