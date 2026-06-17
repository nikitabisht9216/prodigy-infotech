
const apiKey = 'YOUR_REAL_KEY'; // ✅ No braces
const baseUrl = 'https://api.openweathermap.org/data/2.5/weather'; // or 3.0 endpoint as needed

function fetchWeather(city) {
  const url = `${baseUrl}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
      return res.json();
    })
    .then(data => {
      console.log('Weather data:', data);
      // Display your UI here
    })
    .catch(err => alert(`Error fetching weather: ${err.message}`));
}