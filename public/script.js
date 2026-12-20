const form = document.getElementById('bmi-form');
const result = document.getElementById('result');
const button = document.getElementById('calculate-button');

const categoryClasses = {
    'Underweight': 'underweight',
    'Normal weight': 'normal',
    'Overweight': 'overweight',
    'Obese': 'obese'
};

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    result.hidden = true;

    try {
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                weight: Number(document.getElementById('weight').value),
                height: Number(document.getElementById('height').value)
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Calculation failed.');
        }

        result.className = 'result ' + categoryClasses[data.category];
        const bmiText = document.createElement('strong');
        bmiText.textContent = 'BMI: ' + data.bmi.toFixed(2);
        result.replaceChildren(bmiText, 'Category: ' + data.category);
    } catch (error) {
        result.className = 'result error';
        result.textContent = error.message;
    } finally {
        result.hidden = false;
        button.disabled = false;
    }
});
