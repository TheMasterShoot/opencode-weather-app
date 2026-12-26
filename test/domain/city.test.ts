import { describe, it, expect } from 'bun:test';
import type { City, Unit } from '../src/types';

describe('City and Types', () => {
	it('City type should have required fields', () => {
		const city: City = { name: 'Madrid', latitude: 40.41, longitude: -3.7 };
		expect(city.name).toBe('Madrid');
		expect(city.latitude).toBe(40.41);
		expect(city.longitude).toBe(-3.7);
	});

	it('Unit type should be valid', () => {
		const unit: Unit = 'celsius';
		expect(unit).toBe('celsius');
	});
});