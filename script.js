const API_KEY = 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const countryInput = document.getElementById('countryInput');
const messageEl = document.getElementById('message');
const resultEl = document.getElementById('result');

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = 'message message--visible message--' + type;
  resultEl.className = 'result';
  resultEl.classList.remove('result--visible');
}

function clearMessage() {
  messageEl.textContent = '';
  messageEl.className = 'message';
}

function displayResult(data) {
  const iconCode = data.weather[0].icon;
  const iconUrl = 'https://openweathermap.org/img/wn/' + iconCode + '@2x.png';
  const iconAlt = data.weather[0].description;

  const tempCelsius = Math.round(data.main.temp);
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;
  const cityName = data.name;
  const countryCode = data.sys.country;
  const condition = data.weather[0].main;

  resultEl.innerHTML =
    '<p class="result-location">' + cityName + '</p>' +
    '<p class="result-country">' + countryCode + '</p>' +
    '<img class="result-icon" src="' + iconUrl + '" alt="' + iconAlt + '" width="80" height="80">' +
    '<p class="result-temp">' + tempCelsius + '&deg;C</p>' +
    '<p class="result-condition">' + condition + '</p>' +
    '<div class="result-details">' +
      '<div class="detail-item">' +
        '<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10l4.5 4.5"/><circle cx="12" cy="12" r="10"/></svg>' +
        '<div><span class="detail-label">Humidity</span><p class="detail-value">' + humidity + '%</p></div>' +
      '</div>' +
      '<div class="detail-item">' +
        '<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>' +
        '<div><span class="detail-label">Wind</span><p class="detail-value">' + windSpeed + ' m/s</p></div>' +
      '</div>' +
    '</div>';

  resultEl.className = 'result result--visible';
  clearMessage();
}

function handleError(status) {
  if (status === 404) {
    showMessage('City not found. Please check the spelling and try again.', 'error');
  } else if (status === 401) {
    showMessage('Invalid API key. Please configure your OpenWeatherMap API key.', 'error');
  } else if (status === 429) {
    showMessage('Too many requests. Please wait a moment and try again.', 'error');
  } else {
    showMessage('Something went wrong. Please try again later.', 'error');
  }
}

async function fetchWeather(city, country) {
  const query = city + ',' + country;
  const url = BASE_URL + '?q=' + encodeURIComponent(query) + '&appid=' + encodeURIComponent(API_KEY) + '&units=metric';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      handleError(response.status);
      return;
    }
    const data = await response.json();
    displayResult(data);
  } catch (err) {
    showMessage('Network error. Please check your connection and try again.', 'error');
  }
}

searchForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const city = cityInput.value.trim();
  const country = countryInput.value.trim();

  if (!city && !country) {
    showMessage('Please enter at least a city name.', 'error');
    return;
  }

  if (!city) {
    showMessage('Please enter a city name.', 'error');
    return;
  }

  if (!country) {
    showMessage('Please enter a country code.', 'error');
    return;
  }

  fetchWeather(city, country);
});