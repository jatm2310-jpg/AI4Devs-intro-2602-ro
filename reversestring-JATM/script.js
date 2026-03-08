// Función que invierte el texto escrito por el usuario
function invertirTexto() {

    // Obtener el texto del input
    const texto = document.getElementById("textInput").value;

    // Convertir el texto en arreglo, invertirlo y volverlo a unir
    const textoInvertido = texto.split("").reverse().join("");

    // Mostrar el resultado en la página
    document.getElementById("resultado").textContent = textoInvertido;
}