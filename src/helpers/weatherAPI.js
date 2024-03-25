const TOKEN = import.meta.env.VITE_API_KEY;

export const getWeatherByCity = async (cityUrl) => {
  const response = await fetch(`http://api.weatherapi.com/v1/current.json?lang=pt&key=${TOKEN}&q=${cityUrl}`);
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
  try {
    const response = await fetch(`http://api.weatherapi.com/v1/search.json?lang=pt&key=${TOKEN}&q=${term}`);
    const result = await response.json();
    if (!result.length) {
      alert('Nenhuma cidade encontrada');
      return [];
    }
    return result.map(({ url }) => getWeatherByCity(url));
  } catch (error) {
    console.log(error.message);
  }
};
