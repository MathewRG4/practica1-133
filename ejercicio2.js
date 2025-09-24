function miFuncion(cad) {
    if (typeof cad !== "string") {
        throw new TypeError("El argumento debe ser una cadena (string).");
    }

    //convertimos la cadena en un array de caracteres,invertimos y unimos de nuevo
    return cad.split("").reverse().join("");
}
//preuba
let cad = miFuncion("abcd");
console.log(cad); //dcba
