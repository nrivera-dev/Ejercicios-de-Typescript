let codigo: string = (prompt("Ingrese su código (ej: O12345):") || "").toUpperCase();

let estructura: RegExp = /^[OTSN][0-9]{5}$/;

if (estructura.test(codigo)) {
    let letra: string = codigo[0];
    let zona: string = "";

    switch (letra) {
        case "O":
            zona = "Oriental";
            break;
        case "T":
            zona = "Occidental";
            break;
        case "S":
            zona = "Sur";
            break;
        case "N":
            zona = "Norte";
            break;
    }

    alert(`Bienvenido. Diríjase a la zona ${zona}.`);
} else {
    alert("Código inválido. Asegúrese de que tenga el formato correcto.");
}
