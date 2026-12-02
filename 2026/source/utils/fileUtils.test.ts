import { describe, it } from 'node:test';
import { expect } from '@std/expect';
import { blocks, ints, lines } from './fileUtils.ts';
import integers from './testIntegers.txt' with { type: 'text' };
import singleLine from './testSingleLine.txt' with { type: 'text' };

describe('when parsing input text', () => {
	it('should split a file into lines', () => {
		expect(lines(integers)).toEqual(['10', '501', '4321', '4651234', '4']);
	});

	it('should handle CRLF line endings and a missing trailing newline', () => {
		expect(lines('a\r\nb\r\nc')).toEqual(['a', 'b', 'c']);
		expect(lines('')).toEqual([]);
	});

	it('should split blank-line separated blocks', () => {
		expect(blocks('a\nb\n\nc\n\nd\ne\n')).toEqual([['a', 'b'], ['c'], ['d', 'e']]);
	});

	it('should pull every integer out of text', () => {
		expect(ints(integers)).toEqual([10, 501, 4321, 4651234, 4]);
		expect(ints(singleLine)).toEqual([5, 4, 6, 5, 13]);
		expect(ints('target area: x=20..30, y=-10..-5')).toEqual([20, 30, -10, -5]);
		expect(ints('none here')).toEqual([]);
	});
});
