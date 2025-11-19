import axios from "axios";
import { OPENWEATHER_API_KEY } from "@env";

export const fetchWeatherService = async (lat,lon) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          lat: lat,
          lon: lon,
          appid: OPENWEATHER_API_KEY,
          units: "metric",
        },
      }
    );
    return response.data;
  } catch (error) {}
};





