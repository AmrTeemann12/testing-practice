import {expect, jest, test} from '@jest/globals';
import {analyzeArray} from './analyzeArray.js';

test('analyzes array of [1,8,3,4,2,6]', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toStrictEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
})

test('analyzes array with negative integers', () => {
    expect(analyzeArray([0, 5, -3, -5])).toStrictEqual({
        average: -0.75,
        min: -5,
        max: 5,
        length: 4
    })
})

test('analyzes array with floats', () => {
    expect(analyzeArray([3.5, 0.4, 7, 2, 0.1])).toStrictEqual({
        average: 13/5,
        min: 0.1,
        max: 7,
        length: 5
    })
})

test('analyzes all negative numbers array', () => {
    expect(analyzeArray([-4.75, -0.3, -1, -8.5])).toStrictEqual({
        average: -14.55/4,
        min: -8.5,
        max: -0.3,
        length: 4
    })
})

test('analyzes single number array', () => {
    expect(analyzeArray([5])).toStrictEqual({
        average: 5,
        min: 5,
        max: 5,
        length: 1
    })
})

test('handle empty array', () => {
    expect(analyzeArray([])).toStrictEqual({
        average: null,
        min: null,
        max: null,
        length: 0
    })
})