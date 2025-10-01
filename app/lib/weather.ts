import Constants from 'expo-constants';
import { Weather, WeatherError } from '../../types/weather';

const OPENWEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

function getApiKey(): string {
  const extra = (Constants.expoConfig && (Constants.expoConfig as any).extra) || {};
  const key = extra.weatherApiKey || process.env.WEATHER_API_KEY || '';
  if (!key) throw new WeatherError('Missing WEATHER_API_KEY in config');
  return key;
}

function kelvinToC(k: number) {
  return k - 273.15;
}

function cToF(c: number) {
  return c * (9 / 5) + 32;
}

function mapOpenWeatherToWeather(data: any): Weather {
  const city = data.name || 'Unknown';
  const tempC = data.main && typeof data.main.temp === 'number' ? data.main.temp : kelvinToC(data.main.temp);
  const humidity = data.main && data.main.humidity ? data.main.humidity : 0;
  const description = data.weather && data.weather[0] && data.weather[0].description ? data.weather[0].description : '';
  const icon = data.weather && data.weather[0] && data.weather[0].icon ? data.weather[0].icon : '';
  const timestamp = (data.dt ? data.dt * 1000 : Date.now());
  const coords = data.coord ? { lat: data.coord.lat, lon: data.coord.lon } : undefined;

  return {
    city,
    tempC: Math.round((tempC + Number.EPSILON) * 10) / 10,
    tempF: Math.round((cToF(tempC) + Number.EPSILON) * 10) / 10,
    description,
    icon,
    humidity,
    timestamp,
    coords,
  };
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<Weather> {
  const key = getApiKey();
  const url = `${OPENWEATHER_URL}?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${encodeURIComponent(key)}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      const body = await res.text();
      throw new WeatherError(`OpenWeather error: ${res.status} ${body}`, String(res.status));
    }
    const data = await res.json();
    return mapOpenWeatherToWeather(data);
  } catch (err: any) {
    if (err instanceof WeatherError) throw err;
    throw new WeatherError(err.message || 'Network error');
  }
}

export async function fetchWeatherByCity(city: string): Promise<Weather> {
  if (!city) throw new WeatherError('City required');
  const key = getApiKey();
  const url = `${OPENWEATHER_URL}?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(key)}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      const body = await res.text();
      throw new WeatherError(`OpenWeather error: ${res.status} ${body}`, String(res.status));
    }
    const data = await res.json();
    return mapOpenWeatherToWeather(data);
  } catch (err: any) {
    if (err instanceof WeatherError) throw err;
    throw new WeatherError(err.message || 'Network error');
  }
}
