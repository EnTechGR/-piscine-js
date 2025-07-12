/**
 * Finds prices in a given string and returns a 2D array with the full price breakdown.
 * Each inner array contains [fullPriceString, wholeNumberPart, decimalPart].
 * If no decimal part is found, it defaults to "00".
 *
 * @param {string} text The input string to search for prices.
 * @returns {Array<Array<string>>} A 2D array with price breakdowns, or an empty array if no match.
 *
 * @example
 * groupPrice("The item costs USD12.31 and another is EUR50.");
 * // Returns: [["USD12.31", "12", "31"], ["EUR50", "50", "00"]]
 *
 * groupPrice("Price is GBP99");
 * // Returns: [["GBP99", "99", "00"]]
 *
 * groupPrice("No price here.");
 * // Returns: []
 *
 * groupPrice("The price of the cereals is $4.00.");
 * // Returns: [['$4.00', '4', '00']]
 */
function groupPrice(text) {
  // Regular expression to find prices.
  // It looks for:
  // 1. A currency indicator:
  //    - Three uppercase letters (currency code, e.g., USD, EUR) - [A-Z]{3}
  //    OR
  //    - Common currency symbols (e.g., $, €, £, ¥) - [$€£¥]
  //    This entire currency indicator part is a non-capturing group (?:...)
  // 2. One or more digits (whole number part) - (\d+) - captured in group 2
  // 3. Optionally, a decimal point followed by two digits - (?:\.(\d{2}))?
  //    - \. : Matches a literal dot
  //    - (\d{2}) : Captures exactly two digits (decimal part) - captured in group 3
  //    - ?: : Makes the decimal part non-capturing for the outer group
  //    - ? : Makes the entire decimal part optional
  // The outer parentheses ( ... ) capture the full price string (group 1).
  // The 'g' flag ensures all matches are found, not just the first.
  const priceRegex = /((?:[A-Z]{3}|[$€£¥])(\d+)(?:\.(\d{2}))?)/g;

  // Array to store all the price breakdowns.
  const results = [];

  // Use matchAll to get an iterator of all matches.
  // Each match object contains the full match and its capturing groups.
  const matches = text.matchAll(priceRegex);

  // Iterate over each match found.
  for (const match of matches) {
    // match[0] is the full matched string (e.g., "USD12.31" or "$4.00")
    // match[2] is the whole number part (e.g., "12" or "4")
    // match[3] is the decimal part (e.g., "31", "00" or undefined if not present)

    const fullPrice = match[0];
    const wholeNumber = match[2];
    // If the decimal part (match[3]) is undefined (meaning no decimal was found),
    // default it to "00" as per the example's implied requirement.
    const decimalPart = match[3] || "00";

    // Add the breakdown to our results array.
    results.push([fullPrice, wholeNumber, decimalPart]);
  }

  // Return the accumulated results.
  return results;
}
