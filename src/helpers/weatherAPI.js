const apiKey = import.meta.env.VITE_API_KEY;

const baseUrl = `http://api.weatherapi.com/v1/search.json?lang=pt&key=${apiKey}&q=`;

export const searchCities = async (term) => {
  const url = `${baseUrl}${term}`;
  const response = await fetch(url);
  const result = await response.json();
  if (!result.length) return alert('Nenhuma cidade encontrada');
  return result;
};

export const getWeatherByCity = (/* cityURL */) => {
  //   seu código aqui
};
