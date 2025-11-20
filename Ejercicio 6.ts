let operadorSel: string = (prompt("¿Qué operador deseas escoger? (Claro, Tigo o Movistar)") || "").toLowerCase();
let operacionSel: string = (prompt("¿Qué operación deseas elegir? (recarga o paquete)") || "").toLowerCase();

const CV: number = 12000;
const CA: number = 20000;
const TA: number = 22000;
const TB: number = 30000;

if (operadorSel === "claro") {
    if (operacionSel === "recarga") {
        let recarga: number = Number(prompt("Ingrese el valor de su recarga (mayor a 10.000)") || "0");
        if (recarga <= 10000) {
            alert("Lo sentimos, su recarga debe ser mayor a 10.000");
        } else {
            alert(`Operador: claro, tipo de operación: recarga, monto: ${recarga}. Operación realizada con éxito`);
        }
    } else if (operacionSel === "paquete") {
        let paquete: string | false = prompt("Dame un código del paquete válido (CV o CA)") || "";
        let precio: number | undefined;

        if (paquete === "CV") precio = CV;
        else if (paquete === "CA") precio = CA;
        else paquete = false;

        if (paquete === false) {
            alert("El paquete elegido es inválido");
        } else {
            alert(`Operador: claro, tipo: paquete, monto: ${precio}. Operación realizada con éxito`);
        }
    }
}

else if (operadorSel === "tigo") {
    if (operacionSel === "recarga") {
        let recarga: number = Number(prompt("Ingrese el valor de su recarga (mayor a 10.000)") || "0");

        if (recarga <= 10000) {
            alert("Lo sentimos, su recarga debe ser mayor a 10.000");
        } else {
            alert(`Operador: tigo, tipo: recarga, monto: ${recarga}. Operación realizada con éxito`);
        }

    } else if (operacionSel === "paquete") {
        let paquete: string | false = prompt("Dame un código válido (TA o TB)") || "";
        let precio: number | undefined;

        if (paquete === "TA") precio = TA;
        else if (paquete === "TB") precio = TB;
        else paquete = false;

        if (!paquete) {
            alert("Paquete inválido");
        } else {
            alert(`Operador: tigo, tipo: paquete, monto: ${precio}. Operación realizada con éxito`);
        }
    }
}

else if (operadorSel === "movistar") {
    if (operacionSel === "recarga") {
        let recarga: number = Number(prompt("Ingrese el valor de su recarga (mayor a 10.000)") || "0");

        if (recarga <= 10000) {
            alert("La recarga debe ser mayor a 10.000");
        } else {
            alert(`Operador: movistar, tipo: recarga, monto: ${recarga}. Operación realizada con éxito`);
        }
    } else if (operacionSel === "paquete") {
        alert("Movistar no tiene paquetes disponibles por el momento.");
    }
}
