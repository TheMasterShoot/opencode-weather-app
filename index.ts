// Capa de presentación que usa puertos y casos de uso
import readline from 'readline'
import type { City, Unit } from "./src/domain/city"
import type { CityRepository } from "./src/ports/city-repository.port"
import type { WeatherService } from "./src/ports/weather-service.port"
import { CityRepositoryImpl } from "./src/infra/city-repository.file"
import { WeatherServiceImpl } from "./src/infra/weather-service.open-meteo"
import { celsiusToFahrenheit, fahrenheitToCelsius, formatTemperature } from "./src/domain/city"

// Inicializar casos de uso (implementaciones)
const cityRepo: CityRepository = new CityRepositoryImpl()
const weatherService: WeatherService = new WeatherServiceImpl()

// Unidad de temperatura actual
let currentUnit: Unit = "celsius"

// Crear interfaz readline para leer del usuario
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

// Leer una pregunta del usuario
const readLine = (prompt: string): Promise<string> => {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer.trim())
    })
  })
}

// Mostrar menú y obtener selección del usuario
const showMenu = async (): Promise<number> => {
  console.log("\n══════════════════════════════════════")
  console.log("          WEATHER CLI")
  console.log("══════════════════════════════════════")
  console.log(`  1. Clima de ciudad default`)
  console.log(`  2. Clima de todas las ciudades`)
  console.log(`  3. Buscar y agregar ciudad`)
  console.log(`  4. Eliminar ciudad`)
  console.log(`  5. Establecer ciudad default`)
  console.log(`  6. Ajustes (°C/°F) - Actual: ${currentUnit.toUpperCase()}`)
  console.log(`  7. Salir`)
  console.log("══════════════════════════════════════")
  console.log("  Selecciona una opción:")
  
  const input = await readLine("  Selecciona una opción: ")
  const option = Number(input)
  return option >= 1 && option <= 7 ? option : -1
}

// Convertir temperatura según unidad
const convertTemp = (temp: number, unit: Unit): string => formatTemperature(temp, unit)

// Mostrar clima de una ciudad
const showWeather = async (city: City): Promise<void> => {
  const temp = await weatherService.fetchForecast(city, currentUnit)
  if (temp !== null) {
    console.log(`  ${city.name}: ${convertTemp(temp, currentUnit)}`)
  } else {
    console.log(`  ${city.name}: No se pudo obtener el clima`)
  }
}

// Ejecutar opción seleccionada del menú
const executeOption = async (option: number): Promise<boolean> => {
  switch (option) {
    case 1: {
      // Clima de ciudad por defecto (la primera guardada)
      const cities = await cityRepo.loadCities()
      if (cities.length > 0 && cities[0]) {
        console.log(`\n  Clima en ${cities[0].name}:`)
        await showWeather(cities[0])
      } else {
        console.log("\n  No hay ciudades guardadas. Use la opción 3 para agregar una.")
      }
      break
    }

    case 2: {
      // Clima de todas las ciudades
      const cities = await cityRepo.loadCities()
      if (cities.length > 0) {
        console.log("\n  Clima de todas las ciudades:")
        for (const city of cities) {
          await showWeather(city)
        }
      } else {
        console.log("\n  No hay ciudades guardadas.")
      }
      break
    }

    case 3: {
      // Buscar y agregar nueva ciudad
      const cityName = await readLine("\n  Ingrese el nombre de la ciudad: ")
      if (cityName) {
        const city = await weatherService.searchCity(cityName)
        if (city) {
          const newCities = await cityRepo.addCity(city)
          console.log(`\n  ✓ Ciudad "${city.name}" agregada exitosamente!`)
        } else {
          console.log("\n  ✗ Ciudad no encontrada. Intente de nuevo.")
        }
      }
      break
    }

    case 4: {
      // Eliminar ciudad
      const cities = await cityRepo.loadCities()
      if (cities.length > 0) {
        console.log("\n  Ciudades guardadas:")
        cities.forEach((c, i) => console.log(`    ${i + 1}. ${c.name}`))
        const idxInput = await readLine("\n  Número de ciudad a eliminar: ")
        const idx = Number(idxInput)
        if (idx > 0 && idx <= cities.length && cities[idx - 1]) {
          await cityRepo.removeCity(idx - 1)
          const removedCity = cities[idx - 1] as City
          console.log(`\n  ✓ Ciudad "${removedCity.name}" eliminada.`)
        } else {
          console.log("\n  ✗ Número inválido.")
        }
      } else {
        console.log("\n  No hay ciudades para eliminar.")
      }
      break
    }

    case 5: {
      // Establecer ciudad por defecto
      const cities = await cityRepo.loadCities()
      if (cities.length > 0) {
        console.log("\n  Ciudades guardadas:")
        cities.forEach((c, i) => console.log(`    ${i + 1}. ${c.name}`))
        const idxInput = await readLine("\n  Número de ciudad por default: ")
        const idx = Number(idxInput)
        if (idx > 0 && idx <= cities.length && cities[idx - 1]) {
          await cityRepo.setDefaultCity(idx - 1)
          const defaultCity = cities[idx - 1] as City
          console.log(`\n  ✓ Ciudad "${defaultCity.name}" establecida como por defecto.`)
        } else {
          console.log("\n  ✗ Número inválido.")
        }
      } else {
        console.log("\n  No hay ciudades para establecer como por defecto.")
      }
      break
    }

    case 6: {
      // Alternar entre Celsius y Fahrenheit
      currentUnit = currentUnit === "celsius" ? "fahrenheit" : "celsius"
      const unitLabel = currentUnit === "celsius" ? "°C" : "°F"
      console.log(`\n  ✓ Unidad de temperatura cambiada a ${unitLabel}`)
      break
    }

    case 7: {
      // Guardar y salir
      console.log("\n  ¡Hasta luego! Guardando configuración...\n")
      rl.close()
      process.exit(0)
      return false
    }

    default:
      console.log("\n  ✗ Opción inválida. Por favor intente de nuevo.")
  }

  return true
}

// Bucle principal de la aplicación
const main = async (): Promise<void> => {
  console.log("\n  Cargando configuración...")
  const cities = await cityRepo.loadCities()
  
  if (cities.length > 0) {
    console.log(`  Ciudades cargadas: ${cities.map(c => c.name).join(", ")}`)
  } else {
    console.log("  No hay ciudades guardadas aún.")
  }

  while (true) {
    const option = await showMenu()
    if (option === -1) {
      console.log("\n  ✗ Opción inválida. Por favor intente de nuevo.")
      continue
    }
    const shouldContinue = await executeOption(option)
    if (!shouldContinue) break
  }
}

// Ejecutar aplicación
main()