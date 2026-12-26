import type { City, Unit } from "../domain/city"
import { searchCity, fetchForecast } from "../api"

export class WeatherServiceImpl {
  async searchCity(name: string): Promise<City | null> {
    return searchCity(name)
  }

  async fetchForecast(city: City, unit: Unit): Promise<number | null> {
    return fetchForecast(city, unit)
  }
}