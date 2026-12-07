import assert from 'node:assert/strict';
import { vehicleArcPositions } from '../js/wheel.js';

const one = vehicleArcPositions(1, 0, Math.PI / 3, 220);
assert.equal(one.length, 1);
assert.equal(one[0].angle, 0);
assert.equal(one[0].radius, 250);

const many = vehicleArcPositions(3, 0, 0.9, 220);
assert.equal(many.length, 3);
assert.deepEqual(many.map(({ angle }) => angle), [-0.36, 0, 0.36]);
assert(many.every(({ angle }) => Math.abs(angle) < 0.45));
assert(many.every(({ radius }) => radius > 220));
console.log('Wheel vehicle arc positions verified');
