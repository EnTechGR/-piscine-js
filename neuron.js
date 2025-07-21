/**
 * Transforms an array of input strings into a structured object,
 * categorizing questions/orders and their corresponding responses.
 *
 * Each input string is expected to follow the format:
 * "Category: Query/Order - Response: Answer"
 *
 * @param {string[]} data - An array of strings to be processed.
 * @returns {object} A structured object containing categorized questions/orders and their responses.
 */
function neuron(data) {
  const output = {}; // Initialize the main output object

  // Helper function to sanitize keys for object properties
  // Converts "What is ounces?" to "what_is_ounces"
  function sanitizeKey(str) {
    return str
      .toLowerCase() // Convert to lowercase
      .replace(/[^a-z0-9\s]/g, '') // Remove non-alphanumeric characters (excluding spaces)
      .replace(/\s+/g, '_') // Replace spaces with underscores
      .replace(/_+$/, ''); // Remove trailing underscores
  }

  // Define the separator string for responses
  const responseSeparator = ' - Response:';

  // Iterate over each line of data
  data.forEach(line => {
    // Split the line into category and content (e.g., "Questions" and "what is ounces? - Response: ...")
    const categorySeparatorIndex = line.indexOf(':');
    if (categorySeparatorIndex === -1) {
      console.warn(`Skipping malformed line (no category separator): "${line}"`);
      return;
    }
    const categoryRaw = line.substring(0, categorySeparatorIndex).trim();
    const contentRaw = line.substring(categorySeparatorIndex + 1).trim();

    // If splitting fails or content is missing, skip this line
    if (!categoryRaw || !contentRaw) {
      console.warn(`Skipping malformed line (empty category or content): "${line}"`);
      return;
    }

    // Sanitize the category name to be used as a top-level key (e.g., "questions", "orders")
    const categoryKey = sanitizeKey(categoryRaw);

    // Ensure the category exists in the output object
    if (!output[categoryKey]) {
      output[categoryKey] = {};
    }

    // Split the content into query/order and response using indexOf and substring
    const responseSeparatorIndex = contentRaw.indexOf(responseSeparator);

    let queryOrOrderRaw = '';
    let responseRaw = '';

    if (responseSeparatorIndex !== -1) {
      // If the separator is found, extract query/order and response
      queryOrOrderRaw = contentRaw.substring(0, responseSeparatorIndex).trim();
      responseRaw = contentRaw.substring(responseSeparatorIndex + responseSeparator.length).trim();
    } else {
      // If the separator is not found, this line is considered malformed for content parsing.
      // Treat the whole contentRaw as the query/order and set response as empty.
      // This will cause the line to be skipped by the subsequent check.
      queryOrOrderRaw = contentRaw.trim();
      responseRaw = ''; // Explicitly empty if separator not found
    }

    // If splitting fails or parts are missing (e.g., response is empty), skip this line
    if (!queryOrOrderRaw || !responseRaw) {
      console.warn(`Skipping malformed content in line: "${line}"`);
      return;
    }

    // Sanitize the query/order name to be used as an inner key (e.g., "what_is_ounces", "shutdown")
    const queryOrOrderKey = sanitizeKey(queryOrOrderRaw);

    // Check if this specific query/order already exists under its category
    if (!output[categoryKey][queryOrOrderKey]) {
      // If it doesn't exist, initialize it with the original query/order and an empty responses array
      output[categoryKey][queryOrOrderKey] = {
        // The key for the inner object's property (e.g., 'question' or 'order')
        [categoryRaw.toLowerCase().slice(0, -1)]: queryOrOrderRaw,
        responses: []
      };
    }

    // Add the current response to the responses array for this query/order
    output[categoryKey][queryOrOrderKey].responses.push(responseRaw);
  });

  return output; // Return the final structured object
}