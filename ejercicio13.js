function paso1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Paso 1 completado");
      resolve("Resultado del paso 1");
    }, 1000);
  });
}

function paso2(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Paso 2 completado usando:", resultadoAnterior);
      resolve("Resultado del paso 2");
    }, 1000);
  });
}

function paso3(resultadoAnterior) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("✅ Paso 3 completado usando:", resultadoAnterior);
      resolve("Resultado final");
    }, 1000);
  });
}

// ---------- MAL: Anidamiento de Promesas con then() ----------
function procesoConThen() {
  paso1()
    .then((res1) => {
      return paso2(res1).then((res2) => {
        return paso3(res2).then((resFinal) => {
          console.log("🎉 Proceso terminado con:", resFinal);
        });
      });
    })
    .catch((error) => {
      console.error("❌ Error:", error);
    });
}

// ---------- BIEN: Async/Await ----------
async function procesoConAsyncAwait() {
  try {
    const res1 = await paso1();
    const res2 = await paso2(res1);
    const resFinal = await paso3(res2);

    console.log("🎉 Proceso terminado con:", resFinal);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

// ---------- Pruebas ----------
console.log("=== Con .then() (anidamiento) ===");
procesoConThen();

setTimeout(() => {
  console.log("\n=== Con async/await (limpio) ===");
  procesoConAsyncAwait();
}, 4000);
