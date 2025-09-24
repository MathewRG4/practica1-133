function paso1(callback) {
  setTimeout(() => {
    console.log("✅ Paso 1 completado");
    callback(null, "Resultado del paso 1");
  }, 1000);
}

function paso2(resultadoAnterior, callback) {
  setTimeout(() => {
    console.log("✅ Paso 2 completado usando:", resultadoAnterior);
    callback(null, "Resultado del paso 2");
  }, 1000);
}

function paso3(resultadoAnterior, callback) {
  setTimeout(() => {
    console.log("✅ Paso 3 completado usando:", resultadoAnterior);
    callback(null, "Resultado final");
  }, 1000);
}

// ---------- MAL: Callback Hell 😈 ----------
function procesoConCallbacks() {
  paso1((err, res1) => {
    if (err) return console.error(err);
    paso2(res1, (err, res2) => {
      if (err) return console.error(err);
      paso3(res2, (err, resFinal) => {
        if (err) return console.error(err);
        console.log("🎉 Proceso terminado con:", resFinal);
      });
    });
  });
}

// ---------- BIEN: Async/Await 😍 ----------
function paso1Promesa() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Resultado del paso 1"), 1000);
  });
}

function paso2Promesa(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Resultado del paso 2 usando " + resultadoAnterior), 1000);
  });
}

function paso3Promesa(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Resultado final usando " + resultadoAnterior), 1000);
  });
}

async function procesoConAsyncAwait() {
  try {
    const res1 = await paso1Promesa();
    console.log("✅ Paso 1 completado");

    const res2 = await paso2Promesa(res1);
    console.log("✅ Paso 2 completado");

    const resFinal = await paso3Promesa(res2);
    console.log("✅ Paso 3 completado");

    console.log("🎉 Proceso terminado con:", resFinal);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

// ---------- Pruebas ----------
console.log("=== Callback Hell ===");
procesoConCallbacks();

setTimeout(() => {
  console.log("\n=== Async/Await ===");
  procesoConAsyncAwait();
}, 4000);
