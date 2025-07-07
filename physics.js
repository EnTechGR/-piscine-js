function getAcceleration(properties) {
  // Ensure properties is an object and not null
  if (!is.obj(properties)) {
    return "impossible";
  }

  const { f, m, Δv, Δt, d, t } = properties;

  // Formula 1: a = F/m
  if (is.num(f) && is.num(m) && m !== 0) {
    return f / m;
  }

  // Formula 2: a = Δv/Δt
  if (is.num(Δv) && is.num(Δt) && Δt !== 0) {
    return Δv / Δt;
  }

  // Formula 3: a = 2d/t^2
  if (is.num(d) && is.num(t) && t !== 0) {
    return (2 * d) / (t * t);
  }

  // If no formula can be applied
  return "impossible";
}