// Usa tu API Key real de OpenWeatherMap
const API_KEY = "b4fee1fafed6d6b46a38bb4f15d0b0b6";

const selectCiudad = document.getElementById("ciudad");
const tarjetas = document.getElementById("tarjetas");

async function obtenerClima(ciudad) {
  try {
    // Clima actual
    const resHoy = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`
    );
    const dataHoy = await resHoy.json();

    // Pronóstico (para mañana)
    const resForecast = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`
    );
    const dataForecast = await resForecast.json();

    // Validar que haya datos suficientes
    if (!dataForecast.list || dataForecast.list.length < 9) {
      throw new Error("No hay datos suficientes de pronóstico");
    }

    // Tomamos el pronóstico de mañana (aprox 24h después)
    const manana = dataForecast.list[8]; // cada item = 3h, 8*3h = 24h

    mostrarTarjetas(ciudad, dataHoy, manana);
  } catch (error) {
    console.error("Error al obtener clima:", error);
    tarjetas.innerHTML = `<p style="color:red;">No se pudo cargar el clima. Revisa tu API Key o conexión.</p>`;
  }
}

function mostrarTarjetas(ciudad, hoy, manana) {
  tarjetas.innerHTML = `
    <div class="card">
      <h3>${ciudad} - Hoy</h3>
      <p>Temperatura: ${hoy.main.temp} °C</p>
      <p>Clima: ${hoy.weather[0].description}</p>
    </div>
    <div class="card">
      <h3>${ciudad} - Mañana</h3>
      <p>Temperatura: ${manana.main.temp} °C</p>
      <p>Clima: ${manana.weather[0].description}</p>
    </div>
  `;
}

// Evento al cambiar ciudad
selectCiudad.addEventListener("change", (e) => {
  obtenerClima(e.target.value);
});

// Cargar por defecto
obtenerClima(selectCiudad.value);