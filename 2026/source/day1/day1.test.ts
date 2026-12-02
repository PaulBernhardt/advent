import { describe, it } from 'node:test';
import { expect } from '@std/expect';
import { solvePartOne, solvePartTwo } from './day1.ts';
import sample from './day1.sample.txt' with { type: 'text' };
import input from './day1.txt' with { type: 'text' };

describe('when solving the day 1 part one challenge', () => {
	it('should return 186276 on the sample input', () => {
		expect(solvePartOne(sample)).toBe(186276);
	});

	it('should give the answer for the real data', () => {
		expect(solvePartOne(input)).toBe(122120325);
	});
});

describe('when solving the day 1 part two challenge', () => {
	it('should return 0 on the sample input', () => {
		expect(solvePartTwo(sample)).toBe(193050);
	});

	it('should give the answer for the real data', () => {
		expect(solvePartTwo(input)).toBe(134809948);
	});
});
