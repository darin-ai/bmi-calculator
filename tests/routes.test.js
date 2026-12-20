const assert = require('node:assert/strict');
const { test, before, after } = require('node:test');
const app = require('../app');

let server;
let url;

before(async () => {
    await new Promise((resolve, reject) => {
        server = app.listen(0, '127.0.0.1', resolve);
        server.on('error', reject);
    });
    url = 'http://127.0.0.1:' + server.address().port;
});

after(() => new Promise((resolve) => server.close(resolve)));

test('GET / returns HTML', async () => {
    const response = await fetch(url);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /BMI Calculator/);
});

test('POST returns BMI JSON', async () => {
    const response = await fetch(url + '/calculate-bmi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight: 70, height: 1.75 })
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { bmi: 22.86, category: 'Normal weight' });
});

test('invalid and missing input return 400', async () => {
    for (const body of [{ weight: 70, height: 0 }, { weight: 70 }, { weight: -1, height: 1.75 }]) {
        const response = await fetch(url + '/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        assert.equal(response.status, 400);
        assert.ok((await response.json()).error);
    }
});

test('unknown path returns 404', async () => {
    const response = await fetch(url + '/unknown');
    assert.equal(response.status, 404);
});
