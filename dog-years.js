function dogYears(planet, ageInSeconds) {
  const orbitalPeriods = {
    earth: 1.0,
    mercury: 0.2408467,
    venus: 0.61519726,
    mars: 1.8808158,
    jupiter: 11.862615,
    saturn: 29.447498,
    uranus: 84.016846,
    neptune: 164.79132
  };

  const SECONDS_IN_EARTH_YEAR = 31557600;

  const earthYears = ageInSeconds / SECONDS_IN_EARTH_YEAR;
  const planetYears = earthYears / orbitalPeriods[planet.toLowerCase()];
  const dogAge = planetYears * 7;

  return parseFloat(dogAge.toFixed(2));
}
