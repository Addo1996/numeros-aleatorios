function generarNumAleatorio() {
    let numRandom = Math.floor(Math.random() * 100 + 1);
    return numRandom;
}

function mostrarResultados(arregloNumeros) {
    let contenido = "<table><tr>";

    for (let i = 0; i < arregloNumeros.length; i++) {
        contenido += "<td>" + arregloNumeros[i] + "</td>";
    }

    contenido += "</tr></table>";

    // Usamos utilitarios
    mostrarTexto("resultado", contenido);
}

function generarAleatorios() {
    let aleatorios = [];
    let cantidad = recuperarInt("txtCantidad");

    if (isNaN(cantidad) || cantidad < 5 || cantidad > 20) {
        mostrarTexto("resultado", "Por favor ingresa un número entre 5 y 20");
        return;
    }

    for (let i = 0; i < cantidad; i++) {
        let numero = generarNumAleatorio();
        aleatorios.push(numero);
    }

    mostrarResultados(aleatorios);
}