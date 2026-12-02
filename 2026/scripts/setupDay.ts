/**
 * Scaffold a day: `deno task day [day] [--example <answer>]`
 *
 * Creates source/dayN/ with the solution, test, sample and input files. The day defaults to today's
 * date in December. If AOC_SESSION is set (in the environment, or in .env, which the task loads with
 * --env-file), the input is downloaded.
 */
import { parseArgs } from '@std/cli/parse-args';

const YEAR = 2026;

const args = parseArgs(Deno.args, {
	string: ['day', 'example'],
	alias: { D: 'day', E: 'example' },
	default: { example: '0' },
});

function defaultDay(): number | undefined {
	// Puzzles unlock at midnight US Eastern time.
	const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
	return now.getMonth() == 11 && now.getDate() <= 25 ? now.getDate() : undefined;
}

const day = Number(args.day ?? args._[0] ?? defaultDay());
if (!Number.isInteger(day) || day < 1 || day > 25) {
	console.error('Usage: deno task day <1-25> [--example <sample answer>]');
	Deno.exit(1);
}
const example = args.example;

const root = new URL('../', import.meta.url);
const dir = new URL(`source/day${day}/`, root);

try {
	await Deno.stat(dir);
	console.error(`Folder for Day ${day} already exists, aborting!`);
	Deno.exit(1);
} catch (e) {
	if (!(e instanceof Deno.errors.NotFound)) throw e;
}
await Deno.mkdir(dir, { recursive: true });

const solution = `import { lines } from '../utils/fileUtils.ts';

export function solvePartOne(input: string): number {
	const values = lines(input);
	return 0;
}

export function solvePartTwo(input: string): number {
	const values = lines(input);
	return 0;
}
`;

const test = `import { describe, it } from 'node:test';
import { expect } from '@std/expect';
import { solvePartOne, solvePartTwo } from './day${day}.ts';
import sample from './day${day}.sample.txt' with { type: 'text' };
import input from './day${day}.txt' with { type: 'text' };

describe('when solving the day ${day} part one challenge', () => {
	it('should return ${example} on the sample input', () => {
		expect(solvePartOne(sample)).toBe(${example});
	});

	it('should give the answer for the real data', () => {
		expect(solvePartOne(input)).toBe(0);
	});
});

describe('when solving the day ${day} part two challenge', () => {
	it('should return 0 on the sample input', () => {
		expect(solvePartTwo(sample)).toBe(0);
	});

	it('should give the answer for the real data', () => {
		expect(solvePartTwo(input)).toBe(0);
	});
});
`;

await Deno.writeTextFile(new URL(`day${day}.ts`, dir), solution);
await Deno.writeTextFile(new URL(`day${day}.test.ts`, dir), test);
await Deno.writeTextFile(new URL(`day${day}.sample.txt`, dir), '');

const session = Deno.env.get('AOC_SESSION');
let input = '';
if (session) {
	const response = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
		headers: {
			cookie: `session=${session}`,
			'user-agent': Deno.env.get('AOC_USER_AGENT') ?? 'advent-of-code setupDay script (Deno)',
		},
	});
	if (response.ok) {
		input = await response.text();
		console.log(`Downloaded input for day ${day}.`);
	} else {
		console.error(`Could not download input for day ${day}: ${response.status} ${await response.text()}`);
	}
} else {
	console.log('No AOC_SESSION set, so day input is left empty.');
}
await Deno.writeTextFile(new URL(`day${day}.txt`, dir), input);

console.log(`Created source/day${day}/`);
