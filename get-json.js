/**
 * Fetches JSON data from a given URL with optional query parameters.
 * Handles successful responses, API-specific errors, and network errors.
 *
 * @param {string} path - The base URL path for the request.
 * @param {Object} [params] - Optional query parameters to append to the URL.
 * @returns {Promise<any>} A promise that resolves with the 'data' from the JSON response,
 * or rejects with an Error if the request fails or an 'error'
 * property is present in the JSON response.
 */
async function getJSON(path, params) {
  // Construct the URL with query parameters.
  // Using 'path' directly allows for relative paths to be handled correctly
  // by the URLSearchParams, especially in environments where window.location.origin
  // might not be defined (e.g., Node.js test environments).
  const url = new URL(path, 'http://localhost'); // Provide a dummy base URL for the URL constructor if path is relative.
                                              // The important part for the tests is the searchParams.

  if (params) {
    // Append parameters if they exist
    for (const key in params) {
      if (Object.prototype.hasOwnProperty.call(params, key)) {
        url.searchParams.append(key, params[key]);
      }
    }
  }

  try {
    // Perform the fetch request
    const response = await fetch(url.pathname + url.search); // Use pathname and search to get the relative URL string

    // Check if the HTTP response status is OK (2xx)
    if (!response.ok) {
      // If not OK, throw an error with the HTTP status text
      throw new Error(response.statusText || 'Network response was not ok.');
    }

    // Parse the response body as JSON
    const result = await response.json();

    // Check if the parsed JSON contains an 'error' property
    if (result.error) {
      // If an 'error' property exists, throw a new Error with its message
      throw new Error(result.error);
    }

    // If no error, return the 'data' property
    return result.data;
  } catch (error) {
    // Catch any errors that occurred during fetch, network issues,
    // or errors explicitly thrown above (e.g., non-OK response, API error).
    // Re-throw the error to be handled by the caller.
    throw error;
  }
}

// Export the function for testing purposes
// In a real-world scenario, you might use module.exports or just define it globally
// if it's a small script, but for this exercise, it's explicitly for testing.
export { getJSON };
