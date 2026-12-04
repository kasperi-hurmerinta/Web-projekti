async function loadScoreboard() {
    try {
        const response = await fetch("http://localhost:5000/api/players");

        if (!response.ok) {
            throw new Error("Tilastojen lataus epäonnistui");
        }

        const players = await response.json();

        players.sort((a, b) => b.pisteet - a.pisteet);

        const list = document.getElementById("testi");
        list.innerHTML = "";

        players.forEach((player, index) => {
            const playerDiv = document.createElement("div");
            playerDiv.className = "player";

            playerDiv.innerHTML = `
                        <span class="rank">#${index + 1} ${player.screen_name}</span>
                        <span class="score">${player.pisteet}</span>
                    `;

            list.appendChild(playerDiv);
        });

    } catch (error) {
        console.error(error);

        document.getElementById("tilastot-lista").innerHTML =
            "<div class='player'>Tilastojen lataaminen epäonnistui.</div>";
    }
}

window.addEventListener("load", loadScoreboard);