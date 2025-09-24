function obtenerDatosPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const exito = true; // Cambiar a false para simular error
      if (exito) {
        resolve("✅ Datos obtenidos correctamente (promesa)");
      } else {
        reject("❌ Error al obtener los datos (promesa)");
      }
    }, 2000);
  });
}

// --- Versión con promesas (then/catch) ---
console.log("Ejemplo con promesas (.then / .catch):");
obtenerDatosPromesa()
  .then((res) => {
    console.log("Resultado:", res);
  })
  .catch((err) => {
    console.error("Error:", err);
  });

// --- Versión migrada a async/await ---
async function ejecutarAsyncAwait() {
  try {
    console.log("\nEjemplo con async/await:");
    const resultado = await obtenerDatosPromesa();
    console.log("Resultado:", resultado);
  } catch (error) {
    console.error("Error:", error);
  }
}

// Ejecutar la versión async/await
ejecutarAsyncAwait();
