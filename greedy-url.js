/**
 * Extracts all valid HTTP/HTTPS URLs from a given string.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of extracted URLs.
 */
function getURL(dataSet) {
  // Regular expression to match http or https URLs.
  // It looks for 'http://' or 'https://' followed by any characters that are not whitespace,
  // until a whitespace or end of string is encountered.
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const matches = dataSet.match(urlRegex);
  // If no matches are found, return an empty array.
  return matches || [];
}

/**
 * Extracts URLs from a dataSet that have at least 3 query parameters.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of URLs with at least 3 query parameters.
 */
function greedyQuery(dataSet) {
  // Regular expression to match http/https URLs with at least 3 query parameters.
  // - (https?:\/\/[^\s?#]+) : Matches the base URL (http/https, no space, no ?, no #)
  // - (?:\?[^#&\s]+=[^#&\s]+) : Matches the first query parameter (e.g., ?key=value).
  //                             The [^#&\s]+ ensures keys/values don't consume spaces.
  // - (?:&[^#&\s]+=[^#&\s]+){2,} : Matches at least two more query parameters (e.g., &key=value),
  //                               making a total of at least 3.
  //                               The [^#&\s]+ ensures keys/values don't consume spaces.
  const greedyRegex = /(https?:\/\/[^\s?#]+(?:\?[^#&\s]+=[^#&\s]+)(?:&[^#&\s]+=[^#&\s]+){2,})/g;
  const matches = dataSet.match(greedyRegex);
  return matches || [];
}

/**
 * Extracts URLs from a dataSet that have at least 2, but not more than 3 query parameters.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of URLs with 2 or 3 query parameters.
 */
function notSoGreedy(dataSet) {
  // Regular expression to match http/https URLs with exactly 2 or 3 query parameters.
  // - (https?:\/\/[^\s?#]+) : Matches the base URL.
  // - (?:\?[^#&\s]+=[^#&\s]+) : Matches the first query parameter.
  //                             The [^#&\s]+ ensures keys/values don't consume spaces.
  // - (?:&[^#&\s]+=[^#&\s]+){1,2} : Matches 1 or 2 more query parameters,
  //                               making a total of 2 or 3.
  //                               The [^#&\s]+ ensures keys/values don't consume spaces.
  const notSoGreedyRegex = /(https?:\/\/[^\s?#]+(?:\?[^#&\s]+=[^#&\s]+)(?:&[^#&\s]+=[^#&\s]+){1,2})/g;
  const matches = dataSet.match(notSoGreedyRegex);
  return matches || [];
}