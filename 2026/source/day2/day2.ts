import { lines } from '../utils/fileUtils.ts';
import { COLOUR, colourDiff, toColours } from './types.ts';

export function solvePartOne(input: string): number {
	const values = toColours(input);
	let count = colourDiff(COLOUR.r, values[0]);
	for (let i = 0; i < values.length - 1; i++) {
		const diff = colourDiff(values[i], values[i + 1]);
		count += diff;
	}
	return count;
}

export function solvePartTwo(input: string): number {
	return 0;
}
