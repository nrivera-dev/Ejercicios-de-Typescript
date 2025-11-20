let estado: string = (prompt("¿El semáforo está encendido o apagado?") || "").toLowerCase();

if (estado === "apagado") {
    alert("Fallo en el dispositivo");
} else if (estado === "encendido") {
    let color: string = (prompt("¿Cuál es el color del semáforo?") || "").toLowerCase();

    if (color === "verde") {
        alert("Puedes avanzar");
    } else if (color === "amarillo") {
        alert("Precaución");
    } else if (color === "rojo") {
        alert("Deténgase");
    } else {
        alert("Color inválido");
    }

} else {
    alert("Dato inválido, intente otra vez");
}
