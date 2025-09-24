function miFuncion(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("El argumento debe ser un arreglo de números.");
  }
  if (arr.length === 0) {
    throw new Error("El arreglo no puede estar vacío.");
  }

  // Verificamos que todos los elementos sean números
  for (let num of arr) {
    if (typeof num !== "number") {
      throw new TypeError("Todos los elementos deben ser números.");
    }
  }

  // Usamos Math.max y Math.min para obtener mayor y menor
  const mayor = Math.max(...arr);
  const menor = Math.min(...arr);

  return { mayor, menor };
}

// Prueba
let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj); // { mayor: 5, menor: 1 }
