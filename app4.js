const ciudad = document.getElementById("ciudad");
const boton = document.getElementById("buscar");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

async function buscarClima() {
  const nombre = ciudad.value.trim();

  if (nombre === "") {
    mensaje.textContent = "Escribe el nombre de una ciudad";
    return;
  }

  mensaje.textContent = "Buscando...";
  resultado.innerHTML = "";

  try {
    // PASO 1: convertir el nombre de la ciudad en coordenadas
    const resGeo = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nombre)}&count=1&language=es`
    );
    if (!resGeo.ok) throw new Error(`Error ${resGeo.status}`);

    const datosGeo = await resGeo.json();
    console.log(datosGeo); // míralo en la consola (F12)

    // Si la ciudad no existe, la API no trae "results"
    if (!datosGeo.results) {
      mensaje.textContent = "No encontramos esa ciudad";
      return;
    }

    const lugar = datosGeo.results[0];

    // PASO 2: pedir el clima usando las coordenadas
    const resClima = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lugar.latitude}&longitude=${lugar.longitude}&current=temperature_2m,wind_speed_10m`
    );
    if (!resClima.ok) throw new Error(`Error ${resClima.status}`);

    const datosClima = await resClima.json();
    console.log(datosClima);

    mensaje.textContent = "";
    resultado.innerHTML = `
      <h2>${lugar.name}, ${lugar.country}</h2>
      <p>Temperatura: ${datosClima.current.temperature_2m} °C</p>
      <p>Viento: ${datosClima.current.wind_speed_10m} km/h</p>
    `;
  } catch (error) {
    mensaje.textContent = "Algo salió mal: " + error.message;
  }
}

boton.addEventListener("click", buscarClima);