import test from 'node:test';
import assert from 'node:assert/strict';
import { projectile } from '../simulations/projectile/physics.js';
const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a-b) < tolerance, `${a} != ${b}`);
test('reference results, landing, apex and energy conservation', () => {
  const p = projectile(20,45);
  near(p.flightTime,2.883208078); near(p.range,40.774719674,1e-8); near(p.height,10.193679918,1e-8);
  near(p.position(p.flightTime).y,0); near(p.position(p.flightTime).x,p.range);
  near(p.position(p.flightTime/2).y,p.height);
  near(0.5*(20*Math.cos(Math.PI/4))**2 + 9.81*p.height,0.5*20**2);
});
test('complementary angles, scaling and boundary inputs', () => {
  near(projectile(20,30).range,projectile(20,60).range);
  near(projectile(40,45).range,4*projectile(20,45).range);
  for (const [speed,angle] of [[0,45],[20,0],[20,90]]) {
    const p=projectile(speed,angle); assert.ok(Number.isFinite(p.range)); near(p.position(p.flightTime).y,0);
  }
  for (const args of [[-1,45],[20,91],[NaN,45],[20,45,0]]) assert.throws(()=>projectile(...args),RangeError);
});
