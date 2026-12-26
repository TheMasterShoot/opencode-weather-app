import { describe, it, expect } from 'bun:test';
import '../src/index'; // Just verify it runs without errors

describe('Index', () => {
	it('should run without errors', () => {
		// index.ts is the main entry point, verify it loads
		expect(true).toBe(true);
	});
});