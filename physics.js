/**
 * Calculates the acceleration of an object based on its properties using
 * Newton's Second Law of Motion and other kinematic formulas.
 *
 * @param {object} properties - An object containing properties of the object.
 * Expected properties include:
 * - f (number): Force (N)
 * - m (number): Mass (kg)
 * - Δv (number): Change in velocity (m/s)
 * - Δt (number): Change in time (s)
 * - d (number): Distance (m)
 * - t (number): Time (s)
 * @returns {number|string} The calculated acceleration (m/s²) or "impossible"
 * if acceleration cannot be calculated with the given properties.
 */
function getAcceleration(properties) {
  // Ensure properties is an object and not null
  // Replaced is.obj(properties) with standard JavaScript check
  if (typeof properties !== 'object' || properties === null) {
    return "impossible";
  }

  const { f, m, Δv, Δt, d, t } = properties;

  // Helper function to check if a value is a valid number
  // Replaced is.num(value) with standard JavaScript check
  const isValidNumber = (value) => typeof value === 'number' && !isNaN(value);

  // Formula 1: a = F/m
  // Requires Force (f) and Mass (m)
  if (isValidNumber(f) && isValidNumber(m) && m !== 0) {
    return f / m;
  }

  // Formula 2: a = Δv/Δt
  // Requires Change in Velocity (Δv) and Change in Time (Δt)
  if (isValidNumber(Δv) && isValidNumber(Δt) && Δt !== 0) {
    return Δv / Δt;
  }

  // Formula 3: a = 2d/t^2
  // Requires Distance (d) and Time (t)
  if (isValidNumber(d) && isValidNumber(t) && t !== 0) {
    return (2 * d) / (t * t);
  }

  // If no formula can be applied with the given properties
  return "impossible";
}
