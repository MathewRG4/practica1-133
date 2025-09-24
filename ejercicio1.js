function miFuncion(texto) {
    //inicializamos el obejto de las 5 vocales en 0
    const resultado =   {a: 0, e: 0, i: 0, o: 0, u: 0};

    //Recorremos cada letra del texto en minusculas
    for (let letra of texto.toLowerCase()) {
      if (resultado.hasOwnProperty(letra)) {

      }
    }

    return resultado;
}


// Prueba
let obj = miFuncion("euforia");
console.log(obj); //{a: 1, e: 1, i: 1, o: 1, u: 1}