import { isOwnKey } from '@jsfns/core/isOwnKey.js';
import { describe, expect, it } from 'vitest';

describe('"isOwnKey"', () => {
	const sym = Symbol('sym');
	const obj = { a: 1, 0: 'zero', [sym]: true };

	it.each([
		['string key', 'a'],
		['numeric key', 0],
		['numeric string key', '0'],
		['symbol key', sym],
	])('Returns `true` for own %s', (_label, key) => {
		expect(isOwnKey(obj, key)).toBe(true);
	});

	it.each([
		['missing key', 'b'],
		['inherited `toString`', 'toString'],
		['inherited `hasOwnProperty`', 'hasOwnProperty'],
		['`__proto__`', '__proto__'],
		['unknown symbol', Symbol('sym')],
	])('Returns `false` for %s', (_label, key) => {
		expect(isOwnKey(obj, key)).toBe(false);
	});

	it('Returns `true` for own keys with `undefined` values', () => {
		expect(isOwnKey({ a: undefined }, 'a')).toBe(true);
	});

	it('Works on objects without a prototype', () => {
		const bare = Object.assign(Object.create(null), { a: 1 });
		expect(isOwnKey(bare, 'a')).toBe(true);
		expect(isOwnKey(bare, 'b')).toBe(false);
	});

	it('Works on arrays', () => {
		expect(isOwnKey(['x'], 0)).toBe(true);
		expect(isOwnKey(['x'], 'length')).toBe(true);
		expect(isOwnKey(['x'], 'map')).toBe(false);
	});
});
