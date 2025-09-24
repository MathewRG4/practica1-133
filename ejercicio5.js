function miFuncion(cad) {
  if (typeof cad !== "string") {
    throw new TypeError("El argumento debe ser una cadena (string).");
  }

  // Normalizamos a minúsculas para no diferenciar mayúsculas/minúsculas
  const texto = cad.toLowerCase();

  // Invertimos la cadena
  const invertida = texto.split("").reverse().join("");

  // Comparamos original con la invertida
  return texto === invertida;
}

// Pruebas
let band = miFuncion("oruro");
console.log(band); // true

band = miFuncion("hola");
console.log(band); // false
