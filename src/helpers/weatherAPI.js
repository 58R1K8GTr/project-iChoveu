const apiKey = import.meta.env.VITE_API_KEY;

const baseUrlSearchCities = `http://api.weatherapi.com/v1/search.json?lang=pt&key=${apiKey}&q=`;
const baseUrlGetWeatherByCity = `http://api.weatherapi.com/v1/current.json?lang=pt&key=${apiKey}&q=`;

export const getWeatherByCity = async (cityUrl) => {
  const baseUrl = `${baseUrlGetWeatherByCity}${cityUrl}`;
  const response = await fetch(baseUrl);
  const { current, location } = await response.json();
  return {
    temp: current.temp_c,
    condition: current.condition.text,
    icon: current.condition.icon,
    country: location.country,
    name: location.name,
    url: cityUrl,
  };
};

export const searchCities = async (term) => {
  const baseUrl = `${baseUrlSearchCities}${term}`;
  const response = await fetch(baseUrl);
  const result = await response.json();
  if (!result.length) return alert('Nenhuma cidade encontrada');
  return result.map(({ url }) => getWeatherByCity(url));
};
