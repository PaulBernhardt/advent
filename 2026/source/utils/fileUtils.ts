// Inputs are imported as text: `import input from './day1.txt' with { type: 'text' };`

/** Split text into lines, dropping the empty line a trailing newline leaves. */
export function lines(text: string): string[] {
	const result = text.split(/\r?\n/);
	if (result.at(-1) === '') {
		result.pop();
	}
	return result;
}

/** Split text into blank-line separated blocks, each a list of lines. */
export function blocks(text: string): string[][] {
	return text.trimEnd().split(/\r?\n\r?\n/).map(lines);
}

/** Every integer in the text, including negatives, in order. */
export function ints(text: string): number[] {
	return text.match(/-?\d+/g)?.map(Number) ?? [];
}
