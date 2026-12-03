import { describe, it } from 'node:test';
import { expect } from '@std/expect';
import { COLOUR, colourDiff, toColours } from './types.ts';

describe('when parsing types', () => {
	// it.todo('should convert a string of colours to an array of Colours', () => {
	// });
	it('should convert an empty string into an empty array', () => {
		const str = '';
		expect(toColours(str)).toHaveLength(0);
	});

	it('should convert an array with bad colors to an empty array', () => {
		expect(toColours('x')).toHaveLength(0);
	});

	it('should convert a string of colours into colour values', () => {
		expect(toColours('oyr')).toEqual([1, 2, 0]);
	});
});

describe('when comparing colours', () => {
	it('should compare sequential colours', () => {
		expect(colourDiff(COLOUR.r, COLOUR.o)).toBe(1);
	});

	it('should wrap', () => {
		expect(colourDiff(COLOUR.v, COLOUR.r)).toBe(1);
	});

	it('should wrap a lot', () => {
		expect(colourDiff(COLOUR.o, COLOUR.r)).toBe(5);
	});
	it('should wrap all the way the same colours', () => {
		expect(colourDiff(COLOUR.b, COLOUR.b)).toBe(6);
	});
});
