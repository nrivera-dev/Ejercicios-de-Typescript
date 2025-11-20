let Cedula: string = prompt("Dame tu cédula") || "";
let Monto: number = Number(prompt("Dame tu monto de compra") || "0");
let Puntos: number = 100;

if (Monto <= 100000) {
    Puntos += 100;
} else if (Monto > 100000 && Monto <= 500000) {
    Puntos += 250;
} else {
    Puntos += 400;
}

if (Puntos < 500) {
    alert(`A los 500 puntos se te otorga un descuento del 20% en tu siguiente compra.`);
}

if (Puntos >= 500) {
    let descuento: number = Monto * 0.20;
    alert(`¡Felicidades! Tienes un descuento de $${descuento} para tu próxima compra.`);
} else {
    alert(`Sigue acumulando. Te faltan ${500 - Puntos} puntos para llegar a 500.`);
}
