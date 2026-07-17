import {expect, jest, test} from '@jest/globals';
import {calculator} from './calculator.js';

test('adds 1 and 1 to return 2', () => {
    expect(calculator.add(1, 1)).toBe(2);
})

test('adds 2 and negative -5 to return -3', () => {
    expect(calculator.add(2, -5)).toBe(-3);
})

test('adds floats', () => {
    expect(calculator.add(Math.PI, 0.2)).toBe(Math.PI + 0.2);
})

test('subtracts 4 from 7 to return 3', () => {
    expect(calculator.subtract(7, 4)).toBe(3);
})

test('subtracts negative -4 from negative -2 to return 2', () => {
    expect(calculator.subtract(-2, -4)).toBe(2);
})

test('subtracts floats', () => {
    expect(calculator.subtract(5, Math.PI)).toBe(5 - Math.PI);
})

test('multiplies 2 by 6 to return 12', () => {
    expect(calculator.multiply(2, 6)).toBe(12);
})

test('multiplies 12 by negative -2 to return -24', () => {
    expect(calculator.multiply(12, -2)).toBe(-24);
})

test('multiplies floats', () => {
    expect(calculator.multiply(Math.PI, 23)).toBe(Math.PI * 23);
})

test('multiplying to zero return zero', () => {
    expect(calculator.multiply(0, 20)).toBe(0);
})

test('divides 16 by 4 to return 4', () => {
    expect(calculator.divide(16, 4)).toBe(4);
})

test('divides negative -24 by 4 to return -6', () => {
    expect(calculator.divide(-24, 4)).toBe(-6);
})

test('divides floats', () => {
    expect(calculator.divide(12, Math.PI)).toBe(12 / Math.PI);
})

test('dividing zero by a number is 0', () => {
    expect(calculator.divide(0, 22)).toBe(0);
})

test('dividing by zero is NaN', () => {
    expect(calculator.divide(22, 0)).toBeNaN();
})
