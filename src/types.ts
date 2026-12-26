// Types for the weather CLI application
export type Unit = "celsius" | "fahrenheit"

// Saved city with name and coordinates
export interface SavedCity {
  name: string
  latitude: number
  longitude: number
}

// Geocoding API response
export interface GeocodeResponse {
  name: string
  latitude: number
  longitude: number
  count: number
  results: GeocodeResult[]
}

export interface GeocodeResult {
  name: string
  latitude: number
  longitude: number
}

// Forecast API response
export interface ForecastResponse {
  current: {
    temperature_2m: number
    time: string
  }
}

// Menu options
export enum MenuOption {
  DEFAULT_CITY = 1,
  ALL_CITIES,
  ADD_CITY,
  DELETE_CITY,
  SET_DEFAULT,
  SET_UNIT,
  EXIT,
}

// Menu labels in Spanish
export const MENU_OPTIONS: Record<number, string> = {
  [MenuOption.DEFAULT_CITY]: "Clima de ciudad default",
  [MenuOption.ALL_CITIES]: "Clima de todas las ciudades",
  [MenuOption.ADD_CITY]: "Buscar y agregar ciudad",
  [MenuOption.DELETE_CITY]: "Eliminar ciudad",
  [MenuOption.SET_DEFAULT]: "Establecer ciudad default",
  [MenuOption.SET_UNIT]: "Ajustes (°C/°F)",
  [MenuOption.EXIT]: "Salir",
}

// Temperature units
export const TEMPERATURE_UNITS = {
  CELSIUS: "celsius" as const,
  FAHRENHEIT: "fahrenheit" as const,
}
