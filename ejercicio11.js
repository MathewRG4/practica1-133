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

// Encadenamiento de promesas
paso1()
  .then((res1) => paso2(res1))
  .then((res2) => paso3(res2))
  .then((resFinal) => {
    console.log("🎉 Proceso terminado con:", resFinal);
  })
  .catch((error) => {
    console.error("❌ Ocurrió un error:", error);
  });
