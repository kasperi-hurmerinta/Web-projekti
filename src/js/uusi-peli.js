document.getElementById("new-game-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const screen_name = document.getElementById("screen_name").value;

    try {
        const response = await fetch("http://localhost:5000/api/player", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ screen_name }),
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to create player");
        } else {
            localStorage.setItem("playerId", data.id);
            localStorage.setItem("newGame", "true")
            window.location.assign("peli.html?player=" + encodeURIComponent(data.id));
        }


    } catch (error) {
        console.error("Failed to create player:", error);
        alert(error.message);
    }
});