function miPromesa() {
    return new Promise((resolve, reject) => {
        console.log("👻 Esperando 3 segundos...");

        setTimeout(() => {
            resolve("👻 Exito: La promesa se resolvio correctamente.");
  }, 3000);
 });
}

// prueba con .then()
miPromesa().then((mensaje) => {
    console.log(mensaje);
});