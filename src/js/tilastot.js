async function loadScoreboard() {
    try {
        const response = await fetch("http://localhost:5000/api/players");

        if (!response.ok) {
            throw new Error("Tilastojen lataus epäonnistui");
        }

        const players = await response.json();

        players.sort((a, b) => b.pisteet - a.pisteet);

        const list = document.getElementById("tilasto-lista");
        list.innerHTML = "";

        for (let i = 0; i < Math.min(10, players.length); i++) {
            const player = players[i];

            const playerDiv = document.createElement("div");
            playerDiv.className = "player";

            playerDiv.innerHTML = `
                        <span class="rank">#${i + 1} ${player.screen_name}</span>
                        <span class="score">${player.pisteet}</span>
                    `;

            list.appendChild(playerDiv);
        }

    } catch (error) {
        console.error(error);

        document.getElementById("tilasto-lista").innerHTML =
            "<div class='player'>Tilastojen lataaminen epäonnistui tai pelaajia ei ole</div>";
    }
}

window.addEventListener("load", loadScoreboard);