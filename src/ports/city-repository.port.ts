import type { City } from "../domain/city"

export interface CityRepository {
  loadCities(): Promise<City[]>
  saveCities(cities: City[]): Promise<void>
  addCity(city: City): Promise<City[]>
  removeCity(index: number): Promise<City[]>
  setDefaultCity(index: number): Promise<City[]>
}