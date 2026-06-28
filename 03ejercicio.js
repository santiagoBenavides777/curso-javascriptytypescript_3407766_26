// arreglo de estudiantes con nombre y nota
const estudiantes = [
  { nombre: "Ana", nota: 4.2 },
  { nombre: "Luis", nota: 3.0 },
  { nombre: "Marta", nota: 3.8 },
  { nombre: "Carlos", nota: 2.9 },
  { nombre: "Sofía", nota: 4.5 },
  { nombre: "Pedro", nota: 3.6 }
];

let suma = 0;
let notaAlta = 0;
let notaBaja = 5;
let aprobados = 0;

// recorrer con for...of
for (const estudiante of estudiantes) {
  const estado = estudiante.nota >= 3.5 ? "APROBADO" : "REPROBADO";
  console.log(estudiante.nombre, "— Nota:", estudiante.nota, "—", estado);

  suma += estudiante.nota;
  if (estudiante.nota > notaAlta) notaAlta = estudiante.nota;
  if (estudiante.nota < notaBaja) notaBaja = estudiante.nota;
  if (estudiante.nota >= 3.5) aprobados++;
}

// cálculos finales
const promedio = suma / estudiantes.length;
console.log("\nPromedio del grupo:", promedio.toFixed(2));
console.log("Nota más alta:", notaAlta);
console.log("Nota más baja:", notaBaja);
console.log("Estudiantes aprobados:", aprobados);
