const JUGADOR = "¡Tú!";
const MAQUINA = "La Máquina";

window.onload = function () {
    document.getElementById("mensaje").innerText = 
        "Elige una carta para comenzar el duelo 🪄✨";
};

function jugar(cartaJugador) {
    const opciones = ["dragon", "unicornio", "fenix"];
    const cartaMaquina = opciones[Math.floor(Math.random() * opciones.length)];

    let ganador;

    if (cartaJugador === cartaMaquina) {
        ganador = "Empate";
    } else if (
        (cartaJugador === "dragon" && cartaMaquina === "unicornio") ||
        (cartaJugador === "unicornio" || cartaMaquina === "fenix") ||
        (cartaJugador === "fenix" && cartaMaquina === "dragon")
    ) {
        ganador = JUGADOR;
    } else {
        ganador = MAQUINA;
    }

    document.getElementById("mensaje").innerText = `Ganador: ${ganador}`;
    document.getElementById("selecciones").innerText =
        `Elegiste: ${cartaJugador} | Máquina eligió: ${cartaMaquina}`;
}
