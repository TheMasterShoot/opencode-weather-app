// API functions for OpenMeteo (geocoding and forecast)
import type { SavedCity, GeocodeResponse, ForecastResponse } from "./types"

// Search for a city using the OpenMeteo Geocoding API
export const searchCity = async (cityName: string): Promise<SavedCity | null> => {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=es&format=json`
    )
    const data = await response.json() as GeocodeResponse
    
    if (data.results && data.results.length > 0) {
      const result = data.results[0]
      const city: SavedCity = { name: result!.name,
        latitude: result!.latitude,
        longitude: result!.longitude,
      }
      return city
    }
    return null
  } catch (error) {
    console.error("Error al buscar ciudad:", error)
    return null
  }
}

// Fetch forecast for a city using OpenMeteo Forecast API
export const fetchForecast = async (city: SavedCity, unit: string): Promise<number | null> => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m&temperature_unit=${unit}&timezone=auto`
    )
    const data = await response.json() as ForecastResponse
    
    if (data.current && data.current.temperature_2m !== undefined) {
      return data.current.temperature_2m
    }
    return null
  } catch (error) {
    console.error("Error al obtener clima:", error)
    return null
  }
}
