export type City = {
  readonly name: string
  readonly latitude: number
  readonly longitude: number
}

export type Unit = "celsius" | "fahrenheit"

export const celsiusToFahrenheit = (c: number): number =>
  (c * 9) / 5 + 32

export const fahrenheitToCelsius = (f: number): number =>
  ((f - 32) * 5) / 9

export const formatTemperature = (
  temp: number,
  unit: Unit
): string => unit === "celsius" ? `${temp.toFixed(1)}°C` : `${temp.toFixed(1)}°F`