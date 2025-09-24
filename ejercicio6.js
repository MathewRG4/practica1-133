function miFuncion(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("El argumento debe ser un arreglo.");
  }
  if (arr.length < 2) {
    throw new Error("El arreglo debe tener al menos 2 elementos.");
  }

  // Desestructuración: tomamos el primer y segundo elemento
  const [primero, segundo] = arr;

  return { primero, segundo };
}

// Prueba
let resultado = miFuncion([10, 20, 30, 40, 50]);
console.log(resultado); // { primero: 10, segundo: 20 }
