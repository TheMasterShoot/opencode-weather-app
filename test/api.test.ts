import { describe, it, expect } from 'bun:test';
import { searchCity, fetchForecast } from '../src/api';

describe('API', () => {
	it('searchCity should be defined', () => {
		expect(searchCity).toBeDefined();
	});

	it('fetchForecast should be defined', () => {
		expect(fetchForecast).toBeDefined();
	});

	it('searchCity returns a result', async () => {
		const result = await searchCity('Madrid');
		expect(result).toBeDefined();
	});

	it('fetchForecast returns a result', async () => {
		const result = await fetchForecast({ name: 'Madrid', latitude: 40.41, longitude: -3.7 }, 'celsius');
		expect(result).toBeDefined();
	});
});