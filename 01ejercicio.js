//Ingreso del nombre del cliente
let nombre = "Santiago Benavides";
//Ingreso del peso del paquete en kg
let pesoPaquete = 4;
//ingreso de la ciudad de destino del paquete
let ciudad = "bogota";

console.log("hola");
if (pesoPaquete < 2) {
    console.log('El valor de envio del paquete es de $8.000 su peso es de', pesopaquete, 'kg y su ciudad de destino es', ciudad)
} else {
    if (pesoPaquete > 2 && pesoPaquete <5) {
       console.log('El valor por envio de paquete es de $15.000  su peso es de', pesopaquete, 'kg y su ciudad de destino es', ciudad)
    }
}