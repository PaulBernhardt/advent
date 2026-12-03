import { z } from 'zod';

const ColourChars = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
const ColourChar = z.literal(ColourChars);
type ColourChar = z.infer<typeof ColourChar>;

const ColourValue = z.number().min(0).max(ColourChars.length - 1).brand<'ColourValue'>();
type ColourValue = z.infer<typeof ColourValue>;
const colourEntries: [ColourChar, ColourValue][] = ColourChars.map((c, i) => [c, ColourValue.parse(i)]);
const ColourMap = new Map(colourEntries);

export const COLOUR = z.record(z.enum(ColourChars), ColourValue).parse(Object.fromEntries(colourEntries));
export const MAX = ColourChars.length;

const ColourTransformer = ColourChar.transform((c) => ColourMap.get(c));

export function toColours(input: string): ColourValue[] {
	return input.split('').map((s) => ColourTransformer.safeParse(s)).filter((x) => x.success).map((x) => x.data!);
}

export function colourDiff(a: ColourValue, b: ColourValue): number {
	const diff = (b + MAX - a) % MAX;
	return diff ? diff : MAX;
}
