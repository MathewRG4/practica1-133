function obtenerDatosConCallback(callback) {
  setTimeout(() => {
    const exito = true; // Cambiar a false para simular error
    if (exito) {
      callback(null, "✅ Datos obtenidos correctamente (callback)");
    } else {
      callback("❌ Error al obtener los datos", null);
    }
  }, 2000);
}

// --- Wrapper que convierte el callback en promesa ---
function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    obtenerDatosConCallback((err, resultado) => {
      if (err) {
        reject(err);
      } else {
        resolve(resultado);
      }
    });
  });
}

// --- Prueba con .then() ---
console.log("Esperando datos con promesa...");
obtenerDatosPromesa()
  .then((res) => {
    console.log("Resultado recibido con promesa:", res);
  })
  .catch((err) => {
    console.error("Error recibido con promesa:", err);
  });
