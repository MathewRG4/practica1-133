function miFuncion(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("El argumento debe ser un arreglo de números.");
  }

  // Inicializamos el objeto resultado
  const resultado = { pares: [], impares: [] };

  // Recorremos el arreglo y clasificamos
  for (let num of arr) {
    if (typeof num !== "number") {
      throw new TypeError("Todos los elementos deben ser números.");
    }

    if (num % 2 === 0) {
      resultado.pares.push(num);
    } else {
      resultado.impares.push(num);
    }
  }

  return resultado;
}

// Prueba
let obj = miFuncion([1, 2, 3, 4, 5]);
console.log(obj); // { pares: [2, 4], impares: [1, 3, 5] }
