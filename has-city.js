/**
 * Creates a function that checks if a given city belongs to a specific country.
 *
 * @param {string} country - The name of the country.
 * @param {string[]} cities - An array of city names belonging to that country.
 * @returns {function(string): string} A new function that takes a city name as input
 * and returns a string indicating whether the city
 * is from the country.
 */
function hasCity(country, cities) {
  /**
   * Checks if a given city is present in the list of cities for the associated country.
   *
   * @param {string} city - The city name to check.
   * @returns {string} A message indicating whether the city is from the country.
   */
  return function(city) {
    // Check if the provided city is included in the 'cities' array.
    if (cities.includes(city)) {
      // If the city is found, return a confirmation message.
      return `${city} is a city from ${country}`;
    } else {
      // If the city is not found, return a denial message.
      return `${city} is not a city from ${country}`;
    }
  };
}