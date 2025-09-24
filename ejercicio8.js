function ejecutarConRetraso(callback) {
  if (typeof callback !== "function") {
    }

    console.log("Eserando 2 segunsdos...");

    //usamos setTimeout para ejecutar el callback despues de 2000 ms
    setTimeout(() => {
        callback();
    }, 2000);
}

//definamos un callback de prueba 
function miCallback(){
    console.log("😎 Callback ejecutado despues de 2 segundos");
}

//ejecutar 
ejecutarConRetraso(miCallback);

 