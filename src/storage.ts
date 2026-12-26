// Local storage for cities using a JSON file
import type { SavedCity } from "./types"

const STORAGE_FILE = "cities.json"

// Load cities from local file
export async function loadCities(): Promise<SavedCity[]> {
  try {
    const file = Bun.file(STORAGE_FILE)
    // Check if file exists
    if (!file.exists()) {
      return []
    }
    const text = await file.text()
    const data = JSON.parse(text)
    return Array.isArray(data) ? data as SavedCity[] : []
  } catch (error) {
    // File doesn't exist, is empty, or contains invalid JSON
    return []
  }
}

// Save cities to local file
export const saveCities = (cities: SavedCity[]): void => {
  try {
    Bun.write(STORAGE_FILE, JSON.stringify(cities, null, 2))
  } catch (error) {
    console.error("Error saving cities:", error)
  }
}

// Get cities from memory or file
export const getCities = async (): Promise<SavedCity[]> => {
  return loadCities()
}

// Save cities to memory
export const setCities = (cities: SavedCity[]): void => {
  saveCities(cities)
}

// Add a city to the list
export const addCity = async (city: SavedCity): Promise<SavedCity[]> => {
  const cities = await loadCities()
  cities.push(city)
  saveCities(cities)
  return cities
}

// Remove a city from the list
export const removeCity = async (index: number): Promise<SavedCity[]> => {
  const cities = await loadCities()
  if (index >= 0 && index < cities.length) {
    cities.splice(index, 1)
    saveCities(cities)
  }
  return cities
}

// Set the default city (move to first position)
export const setDefaultCity = async (index: number): Promise<SavedCity[]> => {
  const cities = await loadCities()
  if (index >= 0 && index < cities.length) {
    const [defaultCity] = cities.splice(index, 1) as [SavedCity]
    cities.unshift(defaultCity)
    saveCities(cities)
  }
  return cities
}