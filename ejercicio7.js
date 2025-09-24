function miFuncion (arr) {
    if (!Array.isArray(arr)) {
        throw new TypeError("el argumento debe ser un arreglo.");
}
if (arr.length < 3) {
    throw new Error("El arreglo debe tener al menos 3 elementos.");
}

// Desestructuracion con "rest operador"
const [primero, segunsdo, ...resto] =arr;

return {resto};
}

//prueba
let resultado = miFuncion([10, 20, 30, 40, 50]);
console.log(resultado); //{ resto: [30, 40, 50]}