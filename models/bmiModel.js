function isPositiveNumber(value) {
    if (typeof value !== 'number' && typeof value !== 'string') {
        return false;
    }
    if (typeof value === 'string' && value.trim() === '') {
        return false;
    }
    return Number.isFinite(Number(value)) && Number(value) > 0;
}

function calculateBMI(weight, height) {
    if (!isPositiveNumber(weight) || !isPositiveNumber(height)) {
        throw new RangeError('Weight and height must be finite positive numbers.');
    }

    const bmi = Number(weight) / (Number(height) ** 2);

    if (!Number.isFinite(bmi) || bmi <= 0) {
        throw new RangeError('These values produce a BMI outside the supported numeric range.');
    }

    let category;
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    return {
        bmi: Number(bmi.toFixed(2)),
        category
    };
}

module.exports = { calculateBMI };
