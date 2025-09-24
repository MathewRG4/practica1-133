function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = true; // Cambiar a false para simular error
      if (exito) {
        resolve("✅ Datos obtenidos correctamente");
      } else {
        reject("❌ Error al obtener los datos");
      }
    }, 2000);
  });
}

// --- Wrapper que convierte la promesa en callback ---
function obtenerDatosConCallback(callback) {
  obtenerDatosPromesa()
    .then((resultado) => callback(null, resultado)) // null en error porque salió bien
    .catch((error) => callback(error, null)); // pasamos el error y null en resultado
}

// --- Prueba ---
console.log("Esperando datos...");
obtenerDatosConCallback((err, res) => {
  if (err) {
    console.error("Error recibido en callback:", err);
  } else {
    console.log("Resultado recibido en callback:", res);
  }
});
