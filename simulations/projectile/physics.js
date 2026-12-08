// SI units; angle in degrees. Equal launch/landing heights, no air resistance.
export function projectile(speed, degrees, gravity = 9.81) {
  if (![speed, degrees, gravity].every(Number.isFinite) || speed < 0 || degrees < 0 || degrees > 90 || gravity <= 0) throw new RangeError('Invalid projectile parameters');
  const angle = degrees * Math.PI / 180;
  const vx = speed * Math.cos(angle), vy = speed * Math.sin(angle);
  const flightTime = 2 * vy / gravity;
  return { flightTime, range: vx * flightTime, height: vy * vy / (2 * gravity),
    position(time) {
      if (!Number.isFinite(time) || time < 0 || time > flightTime) throw new RangeError('Time outside flight');
      return { x: vx * time, y: Math.max(0, vy * time - gravity * time * time / 2) };
    }
  };
}
