// The 'db' object and its data (countries and results arrays) are provided externally
// and are assumed to be available in the environment where this function runs.
// This code block only defines the 'db' structure and the 'isWinner' function.

const db = (() => {
  // NOTE: The 'countries' and 'results' arrays are provided externally and
  // are NOT included in this immersive document as per instructions.
  // This structure is a representation of the 'db' object's public interface.

  return {
    // Returns the information of the country
    getWinner: async (countryName) => {
      // This is a placeholder for the actual implementation which accesses the 'countries' array.
      // In the real environment, this would find the country object.
      // Example: const match = countries.find((country) => country.name === countryName);
      // For the purpose of this file, we assume 'db.getWinner' is correctly implemented elsewhere.
      // If a country is not found, it should throw an Error('Country Not Found').
      throw new Error("db.getWinner implementation not provided in this file.");
    },
    // Returns the information of the wins of that country
    getResults: async (countryId) => {
      // This is a placeholder for the actual implementation which accesses the 'results' array.
      // In the real environment, this would filter results by countryId.
      // Example: const match = results.filter((result) => result.countryId === countryId);
      // For the purpose of this file, we assume 'db.getResults' is correctly implemented elsewhere.
      // If no results are found, it should throw an Error('Results Not Found').
      throw new Error("db.getResults implementation not provided in this file.");
    },
    // addCountry and addResults are also part of the external db object,
    // but not directly used by isWinner and thus not detailed here.
  }
})();


/**
 * Determines if a given country is a "winner" based on specific criteria
 * related to FIFA World Cup victories.
 *
 * @param {string} countryName - The name of the country to check.
 * @returns {Promise<string>} A Promise that resolves with a string indicating
 * the country's winning status based on the following rules:
 * - "Country never was a winner": If the country is not found in the winners database.
 * - "Country is not what we are looking for because of the continent": If the country
 * is not from the European continent.
 * - "Country is not what we are looking for because of the number of times it was champion":
 * If the country won the FIFA World Cup fewer than 3 times.
 * - "Country won the FIFA World Cup in <years> winning by <results>": If the country
 * meets all criteria (European, 3+ wins), providing the years and scores of its wins.
 */
export async function isWinner(countryName) {
  try {
    // Attempt to retrieve country information from the database
    const country = await db.getWinner(countryName);

    // Attempt to retrieve the winning results for the country
    const countryResults = await db.getResults(country.id);

    // Rule 1: Check if the country is from the European continent
    if (country.continent !== 'Europe') {
      return Promise.resolve(`${countryName} is not what we are looking for because of the continent`);
    }

    // Rule 2: Check if the country won the FIFA World Cup fewer than 3 times
    if (countryResults.length < 3) {
      return Promise.resolve(`${countryName} is not what we are looking for because of the number of times it was champion`);
    }

    // If both continent and win count criteria are met, format the success message
    // Extract years and scores from the results and join them into comma-separated strings
    const years = countryResults.map(result => result.year).join(', ');
    const scores = countryResults.map(result => result.score).join(', ');

    // Return the success message with years and scores
    return Promise.resolve(`${countryName} won the FIFA World Cup in ${years} winning by ${scores}`);

  } catch (error) {
    // Handle specific errors thrown by db.getWinner or db.getResults
    if (error.message === 'Country Not Found') {
      // If the country is not found in the 'countries' list
      return Promise.resolve(`${countryName} never was a winner`);
    }
    // Although 'Results Not Found' is a possible error from db.getResults,
    // if a country is found in 'countries' but has no results, it would
    // implicitly fail the `countryResults.length < 3` check and return
    // "Country is not what we are looking for because of the number of times it was champion".
    // However, for explicit error handling if getResults truly throws for no results:
    if (error.message === 'Results Not Found') {
        return Promise.resolve(`${countryName} never was a winner`);
    }
    // Re-throw any other unexpected errors that were not explicitly handled
    throw error;
  }
}
