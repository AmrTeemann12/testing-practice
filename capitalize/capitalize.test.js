import {expect, jest, test} from '@jest/globals';
import {capitalize} from './capitalize.js';

test('capitalize first letter of a string', () => {
    const testCases = [
        {input: 'egg', expected: 'Egg'},
        {input: 'cat', expected: 'Cat'},
        {input: 'tea', expected: 'Tea'},
    ]
    testCases.forEach(testCase => {
        expect(capitalize(testCase.input)).toBe(testCase.expected);
    })
})

test('capitalize first letter for multi words string', () => {
    expect(capitalize('i RetURN Home EaRLY')).toBe('I RetURN Home EaRLY')
})