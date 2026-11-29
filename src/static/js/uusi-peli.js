const valitse = document.querySelector(".start-game-button")
valitse.addEventListener("click", uusiPeli)

async function uusiPeli() {
    const response = await fetch("/uusi-peli")
    const data = await response.json();

    console.log(data)

    if (data.success === true) {
        return "Testi"
    }
    if (data.success === false) {
        alert(data.message)
    }
}