import {expect, jest, test} from '@jest/globals';
import {reverseString} from './reverseString.js';

test('reverse all small "green" to all capital "GREEN"', () => {
    expect(reverseString('green')).toBe('GREEN');
})

test('reverse all capital "WATER" to all small "water"', () => {
    expect(reverseString('WATER')).toBe('water');
})

test('reverse mixed "GrEEn WatEr" to "gReeN wATeR"', () => {
    expect(reverseString('GrEEn WatEr')).toBe('gReeN wATeR');
})