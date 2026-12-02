import { ints } from '../utils/fileUtils.ts';

type IdCount = {
	id: number;
	count: number;
};

function itemCounts(values: number[]): IdCount[] {
	const count = new Map<number, number>();
	for (const value of values) {
		count.set(value, (count.get(value) ?? 0) + 1);
	}
	return [...count.entries().map(([id, count]) => ({ id, count }))].sort((a, b) => b.count - a.count);
}

export function solvePartOne(input: string): number {
	const values = ints(input);
	const idCounts = itemCounts(values);
	let result = 1;
	for (let i = 0; i < 3; i++) {
		result *= idCounts[i]?.id ?? 1;
	}
	return result;
}

export function solvePartTwo(input: string): number {
	const values = ints(input);
	const idCounts = itemCounts(values);
	let result = 1;
	const lastIndex = idCounts.length - 1;
	for (let i = 0; i < 3; i++) {
		result *= idCounts[lastIndex - i]?.id ?? 1;
	}
	return result;
}
