const conceptosNocturnos = [
  {
    codigo: "NOCTURNIDAD", //CONCEPTO
    rango: { inicio: "22:00", fin: "06:00" } //RANGO DEFINIDO
  }
];
function horaAMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}
//calcular horas de rangos
function calcularHorasEnRango(fichajeInicio, fichajeFin, rangoInicio, rangoFin) {
  // Convertir rangos a minutos considerando que pueden pasar la medianoche
  if (rangoFin <= rangoInicio) rangoFin += 1440; // rango cruza medianoche
  let inicio = fichajeInicio;
  let fin = fichajeFin;
  if (fin <= inicio) fin += 1440; // fichaje cruza medianoche

  // Calcular superposición
  let start = Math.max(inicio, rangoInicio);
  let end = Math.min(fin, rangoFin);
  let total = Math.max(0, end - start);

  // Además, si el fichaje cruza medianoche, evaluar el rango "del día siguiente"
  start = Math.max(inicio, rangoInicio + 1440);
  end = Math.min(fin, rangoFin + 1440);
  total += Math.max(0, end - start);

  return total / 60; // devolver horas
}

//FUNCION PARA CALCULAR NOCTURNIDAD -* SOLO LAS HORAS PARA LA CUANTIA
function calcularHorasNocturnas(fichaje, rangos) {
  const resultado = {};

  let inicio = horaAMinutos(fichaje.horaInicio);
  let fin = horaAMinutos(fichaje.horaFin);

  if (fin <= inicio) fin += 1440;

  rangos.forEach(r => {
    const rangoInicio = horaAMinutos(r.rango.inicio);
    const rangoFin = horaAMinutos(r.rango.fin);

    const horas = calcularHorasEnRango(
      inicio,
      fin,
      rangoInicio,
      rangoFin
    );

    resultado[r.codigo] = horas;
  });

  return resultado;
}


function calcularNocturnidad() {
  const fecha = document.getElementById("fecha").value;
  const horaEntrada = document.getElementById("horaEntrada").value;
  const horaSalida = document.getElementById("horaSalida").value;

  if (!fecha || !horaEntrada || !horaSalida) {
    alert("Completa todos los campos");
    return;
  }

  const fichaje = {
    fecha,
    horaInicio: horaEntrada,
    horaFin: horaSalida
  };

  const horasNocturnas = calcularHorasNocturnas(
    fichaje,
    conceptosNocturnos
  );

  mostrarResultado(horasNocturnas);
}
function mostrarResultado(horasNocturnas) {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = "<h3>Resultado</h3>";

  if (Object.keys(horasNocturnas).length === 0) {
    contenedor.innerHTML += "<p>No hay nocturnidad en este convenio.</p>";
    return;
  }

  for (const codigo in horasNocturnas) {
    contenedor.innerHTML += `
      <p>${codigo}: ${horasNocturnas[codigo]} horas</p>
    `;
  }
}
