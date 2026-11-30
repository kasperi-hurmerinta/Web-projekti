function miksi_submittaat(event) {
    event.preventDefault();
}

document.getElementById("new-game-form").addEventListener("submit", miksi_submittaat);

async function uusiPeli(event) {

    const screen_name = document.getElementById("screen_name").value;

    const formData = new FormData();
    formData.append("screen_name", screen_name);

    const response = await fetch("/uusi-peli", {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    console.log(data);

    if (data.success === true) {
        alert(data.message);
    }
    if (data.success === false) {
        alert(data.message);
    }
}