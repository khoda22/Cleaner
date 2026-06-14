function limpiarTexto(){

    let texto = document
        .getElementById("input_texto")
        .value;


    let quitar = document
        .getElementById("input_quitar")
        .value;



    // Convertir líneas a eliminar en lista

    let listaQuitar = quitar
        .split("\n")
        .map(linea => linea.trim())
        .filter(linea => linea !== "");



    // Separar texto original

    let lineas = texto.split("\n");



    // Filtrar líneas eliminadas

    let limpio = lineas.filter(linea => {

        return !listaQuitar.includes(
            linea.trim()
        );

    });



    document
        .getElementById("output_limpio")
        .value = limpio.join("\n");

}



function copiarTexto(){

    let resultado =
        document
        .getElementById("output_limpio");


    resultado.select();


    navigator.clipboard.writeText(
        resultado.value
    );


    alert("Texto copiado correctamente ✅");

}