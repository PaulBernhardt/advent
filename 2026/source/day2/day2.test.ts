import { describe, it } from 'node:test';
import { expect } from '@std/expect';
import { solvePartOne, solvePartTwo } from './day2.ts';
import sample from './day2.sample.txt' with { type: 'text' };
import input from './day2.txt' with { type: 'text' };

describe('when solving the day 2 part one challenge', () => {
	it('should return 16 on the sample input', () => {
		expect(solvePartOne(sample)).toBe(16);
	});

	it('should give the answer for the real data', () => {
		expect(solvePartOne(input)).toBe(3400);
	});
});

describe('when solving the day 2 part two challenge', () => {
	it('should return 0 on the sample input', () => {
		expect(solvePartTwo('rybryb')).toBe(32);
	});

	it('should give the answer for the real data', () => {
		expect(solvePartTwo(input)).toBe(0);
	});
});
