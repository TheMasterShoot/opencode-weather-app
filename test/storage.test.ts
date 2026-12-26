import { describe, it, expect } from 'bun:test';
import { loadCities, saveCities, addCity, removeCity, setDefaultCity } from '../src/storage';
import type { SavedCity } from '../src/types';

describe('Storage', () => {
	it('should export all functions', () => {
		expect(loadCities).toBeDefined();
		expect(saveCities).toBeDefined();
		expect(addCity).toBeDefined();
		expect(removeCity).toBeDefined();
		expect(setDefaultCity).toBeDefined();
	});

	it('loadCities should return cities from file', async () => {
		const cities = await loadCities();
		expect(Array.isArray(cities)).toBe(true);
		expect(cities.length).toBeGreaterThan(0);
	});

	it('saveCities should be a function', () => {
		expect(typeof saveCities).toBe('function');
	});

	it('addCity should return array', async () => {
		const result = await addCity({ name: 'Test', latitude: 0, longitude: 0 } as SavedCity);
		expect(Array.isArray(result)).toBe(true);
	});
});