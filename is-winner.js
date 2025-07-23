export async function isWinner(countryName) {
  try {
    // Attempt to retrieve country information from the database
    // 'db' is assumed to be globally available or imported from the test environment.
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
