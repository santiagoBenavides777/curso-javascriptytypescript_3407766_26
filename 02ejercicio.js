//Ingreso del nombre del cliente
let nombre = "Santiago Benavides";
//Ingreso de la edad del cliente
//descuentos*edad:  (<18 años 20%descuento) (>60 y <99 años 30%descuento) 
let edad = 16;
//ingreso de el plan elegido por el cliente
//planes: (1=basico $80.000) (2=estandar $130.000) (3=premium $200.000)
let plan = 2;

let precioPlan;
switch (plan) {
    case 1:                
        precioPlan = 80000;
        break;
    case 2:
        precioPlan = 130000;
        break;
    case 3:
        precioPlan = 200000;
        break;
}           

let descuento = 0;
if (edad < 18) {
    descuento = 0.2;
} else if (edad > 60 && edad < 99) {
    descuento = 0.3;
}

let precioFinal = precioPlan - (precioPlan * descuento);    


console .log("hola", nombre, "el plan elegido es el numero", plan, "y su edad es", edad, "años");
if (edad < 18) {
    console.log(`El valor del plan elegido es de $80.000 y el descuento por edad es de 20% y el precio final es de $64.000`)
} else {
    if (edad > 60 && edad < 99) {
        console.log(`El valor del plan elegido es de $80.000 y el descuento por edad es de 30% y el precio final es de $56.000`)
    }
}

console.log("El valor del plan elegido es de $" + precioPlan + " y el descuento por edad es de " + (descuento * 100) + "% y el precio final es de $" + precioFinal);

console.log("Gracias por su compra, " + nombre + "!");
