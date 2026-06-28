// función para procesar retiro
function procesarRetiro(nombre, saldo, monto) {
  if (monto <= 0) {
    return { mensaje: "El monto debe ser mayor a cero" };
  }
  if (saldo >= monto) {
    return {
      nombre,
      saldoAnterior: saldo,
      montoRetirado: monto,
      nuevoSaldo: saldo - monto
    };
  } else {
    return {
      nombre,
      mensaje: "Saldo insuficiente, faltan $" + (monto - saldo).toLocaleString("es-CO")
    };
  }
}

// ejemplo de uso
const resultado = procesarRetiro("Juan Pérez", 500000, 200000);

if (resultado.mensaje) {
  console.log(resultado.mensaje);
} else {
  console.log("Cliente:", resultado.nombre);
  console.log("Saldo anterior: $" + resultado.saldoAnterior.toLocaleString("es-CO"));
  console.log("Monto retirado: $" + resultado.montoRetirado.toLocaleString("es-CO"));
  console.log("Nuevo saldo: $" + resultado.nuevoSaldo.toLocaleString("es-CO"));
}
