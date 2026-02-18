const fs = require("fs");


function leerArchivo(ruta, callback) {

    const stream = fs.createReadStream(ruta, "utf8");

    stream.on("data", (data) => {
        return callback(null, data);
    });

    stream.on("error", (error) => {
        return callback(error, null);
    });
}


leerArchivo("texto.txt", (error, resultado) => {

    if (error) {
        return console.log("Error:", error);
    }

    console.log("Contenido del archivo:");
    console.log(resultado);

});
