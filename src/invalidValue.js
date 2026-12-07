/** A bad value from game code. Setup calls let it through; calls during play warn and ignore it (see `duringPlay` in mechanics.js). */
export class InvalidValue extends Error {}

export function finite(value, name) {
  if (!Number.isFinite(value)) throw new InvalidValue(`${name} must be finite.`);
  return value;
}
