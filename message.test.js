const test = require('node:test');
const assert = require('node:assert');
const getMessage = require('./message');

test('Check application message', () => {
    assert.strictEqual(
        getMessage(),
        'CI/CD Pipeline is working!'
    );
});