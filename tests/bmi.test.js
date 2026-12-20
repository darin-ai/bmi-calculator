const assert = require('node:assert/strict');
const { test } = require('node:test');
const { calculateBMI } = require('../models/bmiModel');

test('BMI formula and rounding', () => {
    assert.deepEqual(calculateBMI(70, 1.75), {
        bmi: 22.86,
        category: 'Normal weight'
    });
});

test('category boundaries use unrounded BMI', () => {
    for (const [weight, category] of [
        [18.499, 'Underweight'], [18.5, 'Normal weight'],
        [24.999, 'Normal weight'], [25, 'Overweight'],
        [29.999, 'Overweight'], [30, 'Obese']
    ]) {
        assert.equal(calculateBMI(weight, 1).category, category);
    }
});

test('invalid inputs are rejected', () => {
    for (const value of [undefined, null, '', ' ', 'abc', 0, -1, Infinity, NaN, true, []]) {
        assert.throws(() => calculateBMI(value, 1.75), RangeError);
        assert.throws(() => calculateBMI(70, value), RangeError);
    }
});
