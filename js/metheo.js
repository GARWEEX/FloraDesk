export async function getWeather() {
  const city = document.getElementById('city-input').value;
  const box = document.getElementById('weather-box');
  box.textContent = 'Chargement...';

  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geo = await geoRes.json();
    if (!geo.results) {
      box.textContent = 'Ville introuvable';
      return;
    }

    const { latitude, longitude, name } = geo.results[0];
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`);
    const data = await res.json();
    const w = data.current;

    let conseil = 'Arrosage habituel';
    if (w.precipitation > 0) conseil = 'Risque de pluie : réduire l’arrosage';
    else if (w.temperature_2m >= 30) conseil = 'Forte chaleur : surveiller l’hydratation';

    box.innerHTML = `${name} : ${w.temperature_2m}°C | Vent : ${w.wind_speed_10m} km/h | Pluie : ${w.precipitation} mm <br> Conseil : ${conseil}`;
  } catch {
    box.textContent = 'Erreur météo';
  }
}

document.getElementById('weather-btn').onclick = getWeather;
getWeather();