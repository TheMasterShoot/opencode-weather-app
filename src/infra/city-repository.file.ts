import type { City } from "../domain/city"
import { loadCities, saveCities } from "../storage"

export class CityRepositoryImpl {
  async loadCities(): Promise<City[]> {
    const cities = loadCities()
    // Type assertion - both SavedCity and City have same structure: name, latitude, longitude
    return cities as unknown as City[]
  }

  async saveCities(cities: City[]): Promise<void> {
    saveCities(cities)
  }

  async addCity(city: City): Promise<City[]> {
    const cities = await this.loadCities()
    cities.push(city)
    saveCities(cities)
    return cities
  }

  async removeCity(index: number): Promise<City[]> {
    const cities = await this.loadCities()
    if (index >= 0 && index < cities.length) {
      cities.splice(index, 1)
      saveCities(cities)
    }
    return cities
  }

  async setDefaultCity(index: number): Promise<City[]> {
    const cities = await this.loadCities()
    if (index >= 0 && index < cities.length) {
      const [defaultCity] = cities.splice(index, 1) as [City]
      cities.unshift(defaultCity)
      saveCities(cities)
    }
    return cities
  }
}