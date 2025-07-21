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

  // Iterate over each line of data
  data.forEach(line => {
    // Split the line into category and content (e.g., "Questions" and "what is ounces? - Response: ...")
    const [categoryRaw, contentRaw] = line.split(':', 2).map(s => s.trim());

    // If splitting fails or content is missing, skip this line
    if (!categoryRaw || !contentRaw) {
      console.warn(`Skipping malformed line: "${line}"`);
      return;
    }

    // Sanitize the category name to be used as a top-level key (e.g., "questions", "orders")
    const categoryKey = sanitizeKey(categoryRaw);

    // Ensure the category exists in the output object
    if (!output[categoryKey]) {
      output[categoryKey] = {};
    }

    // Split the content into query/order and response
    // Example: "what is ounces? - Response: Ounce, unit of weight..."
    // Use a regex to handle potential variations in whitespace around '- Response:'
    const parts = contentRaw.split(/\s*-\s*Response:\s*/, 2);
    const queryOrOrderRaw = parts[0] ? parts[0].trim() : '';
    const responseRaw = parts[1] ? parts[1].trim() : '';

    // If splitting fails or parts are missing, skip this line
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
        [categoryRaw.toLowerCase().slice(0, -1)]: queryOrOrderRaw, // 'question' or 'order'
        responses: []
      };
    }

    // Add the current response to the responses array for this query/order
    output[categoryKey][queryOrOrderKey].responses.push(responseRaw);
  });

  return output; // Return the final structured object
}