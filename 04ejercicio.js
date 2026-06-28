// arreglo de ventas de 5 días
const ventas = [
  { dia: "Lunes", vendedor: "Ana", unidades: 8, totalVendido: 200000 },
  { dia: "Martes", vendedor: "Luis", unidades: 12, totalVendido: 350000 },
  { dia: "Miércoles", vendedor: "Marta", unidades: 5, totalVendido: 120000 },
  { dia: "Jueves", vendedor: "Carlos", unidades: 15, totalVendido: 500000 },
  { dia: "Viernes", vendedor: "Sofía", unidades: 9, totalVendido: 180000 }
];

// función para calcular total de la semana
function totalSemana(arr) {
  return arr.reduce((acc, venta) => acc + venta.totalVendido, 0);
}

// función para encontrar el mejor día
function mejorDia(arr) {
  return arr.reduce((max, venta) => venta.totalVendido > max.totalVendido ? venta : max);
}

// función para filtrar días con más de 10 unidades
function diasDestacados(arr) {
  return arr.filter(venta => venta.unidades > 10);
}

// función para imprimir reporte
function reporte(arr) {
  console.log("Total semana: $" + totalSemana(arr).toLocaleString("es-CO"));
  const mejor = mejorDia(arr);
  console.log("Mejor día:", mejor.dia, "— $" + mejor.totalVendido.toLocaleString("es-CO"));
  console.log("Días con más de 10 unidades:");
  diasDestacados(arr).forEach(v => console.log(v.dia, "-", v.unidades, "unidades"));
}

// llamar reporte
reporte(ventas);
