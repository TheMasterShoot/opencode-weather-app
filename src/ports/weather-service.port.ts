import type { City, Unit } from "../domain/city"

export interface WeatherService {
  searchCity(name: string): Promise<City | null>
  fetchForecast(city: City, unit: Unit): Promise<number | null>
}