import { describe, it, expect } from 'bun:test';
import { City, SavedCity, Unit, MenuOption, MENU_OPTIONS, TEMPERATURE_UNITS } from '../src/types';

describe('Types', () => {
	it('City type should have required fields', () => {
		const city: City = { name: 'Madrid', latitude: 40.41, longitude: -3.7 };
		expect(city.name).toBe('Madrid');
		expect(typeof city.latitude).toBe('number');
		expect(typeof city.longitude).toBe('number');
	});

	it('SavedCity type should have required fields', () => {
		const city: SavedCity = { name: 'Madrid', latitude: 40.41, longitude: -3.7 };
		expect(city.name).toBe('Madrid');
		expect(typeof city.latitude).toBe('number');
		expect(typeof city.longitude).toBe('number');
	});

	it('Unit type should be celsius or fahrenheit', () => {
		const unit: Unit = 'celsius';
		expect(unit).toBe('celsius');
	});

	it('MenuOption enum values', () => {
		expect(MenuOption.DEFAULT_CITY).toBe(1);
		expect(MenuOption.ALL_CITIES).toBe(2);
		expect(MenuOption.ADD_CITY).toBe(3);
		expect(MenuOption.DELETE_CITY).toBe(4);
		expect(MenuOption.SET_DEFAULT).toBe(5);
		expect(MenuOption.SET_UNIT).toBe(6);
		expect(MenuOption.EXIT).toBe(7);
	});

	it('MENU_OPTIONS should have Spanish labels', () => {
		expect(MENU_OPTIONS[MenuOption.DEFAULT_CITY]).toBe('Clima de ciudad default');
		expect(MENU_OPTIONS[MenuOption.ALL_CITIES]).toBe('Clima de todas las ciudades');
	});

	it('TEMPERATURE_UNITS should have CELSIUS and FAHRENHEIT', () => {
		expect(TEMPERATURE_UNITS.CELSIUS).toBe('celsius');
		expect(TEMPERATURE_UNITS.FAHRENHEIT).toBe('fahrenheit');
	});
});