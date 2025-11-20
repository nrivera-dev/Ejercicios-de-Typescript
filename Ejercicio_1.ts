let lavadoras_pequeñas: number = parseInt(prompt("¿Cuántas horas va a alquilar una lavadora pequeña?") || "0");
let lavadoras_grandes: number = parseInt(prompt("¿Cuántas horas va a alquilar una lavadora grande?") || "0");

let costo_total: number = (lavadoras_pequeñas * 3000) + (lavadoras_grandes * 4000);

if (lavadoras_grandes + lavadoras_pequeñas > 10) {
    costo_total = costo_total * 0.97;
}

alert("El costo total a pagar es: " + costo_total);
