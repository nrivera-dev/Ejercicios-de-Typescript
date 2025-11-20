let revista: string = (prompt("¿A qué revista desea suscribirse (Dinero, National Geographic o American Journal)?") || "").toLowerCase();
let tiempo: string = prompt("¿Qué tiempo de suscripción? (3 meses, 6 meses o 1 año)") || "";
let operador: string = (prompt("¿Cuál es el nombre de tu operador de celular?") || "").toLowerCase();

interface Precios {
    [key: string]: {
        [key: string]: number;
    };
}

let precios: Precios = {
    "dinero": { "3 meses": 6, "6 meses": 11, "1 año": 20 },
    "national geographic": { "3 meses": 10, "6 meses": 13, "1 año": 22 },
    "american journal": { "3 meses": 12, "6 meses": 18, "1 año": 30 }
};

let costo: number | undefined = precios[revista]?.[tiempo];

if (costo === undefined) {
    alert("Opción inválida. Revise el nombre de la revista o el tiempo.");
} else {
    if (operador === "claro") {
        costo = costo * 0.95;
    }
    alert(`El total a pagar por la suscripción es: ${costo} USD`);
}
