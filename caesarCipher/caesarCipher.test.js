import {expect, jest, test} from '@jest/globals';
import {caesarCipher} from './caesarCipher.js';

test('shifts "abc" by 3 returning "def"', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
})

test('shifts "def" by 2 returning "fgh"', () => {
    expect(caesarCipher('def', 2)).toBe('fgh');
})

test('preserves cases "HeLLo" shifted by 3 returning "KhOOr"', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
})

test('shifting "xyz" by 3 wraps back to "abc"', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
})

test('shifting "deF" by 28 wraps and shifts back to "fgh"', () => {
    expect(caesarCipher('def', 28)).toBe('fgh');
})

test('shifting "xyz" by 29 wraps and shifts back to "abc"', () => {
    expect(caesarCipher('xyz', 29)).toBe('abc');
})

test('preserves non alphabetic characters as is', () => {
    expect(caesarCipher('Hello, world!', 3)).toBe('Khoor, zruog!');
})