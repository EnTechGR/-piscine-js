/**
 * Merges two objects into a new object based on specific type-dependent rules.
 *
 * Rules:
 * - Arrays: Concatenated.
 * - Strings: Concatenated with a space.
 * - Numbers: Added together.
 * - Objects: Recursively merged.
 * - Type Mismatch: Replaced with the value from the second object (if it exists).
 *
 * @param {object} obj1 The first object to merge.
 * @param {object} obj2 The second object to merge.
 * @returns {object} A new object resulting from the fusion of obj1 and obj2.
 */
function fusion(obj1, obj2) {
  const result = {};

  // Get all unique keys from both objects
  const allKeys = new Set([...Object.keys(obj1), ...Object.keys(obj2)]);

  for (const key of allKeys) {
    const value1 = obj1[key];
    const value2 = obj2[key];

    // Check if value2 exists for the current key
    if (value2 === undefined) {
      // If key only exists in obj1, keep its value
      result[key] = value1;
      continue;
    }

    // Check if value1 exists for the current key
    if (value1 === undefined) {
      // If key only exists in obj2, keep its value
      result[key] = value2;
      continue;
    }

    // Determine the type of both values
    const type1 = Array.isArray(value1) ? 'array' : typeof value1;
    const type2 = Array.isArray(value2) ? 'array' : typeof value2;

    // Handle different types
    if (type1 === type2) {
      switch (type1) {
        case 'array':
          // Concatenate arrays
          result[key] = [...value1, ...value2];
          break;
        case 'string':
          // Concatenate strings with a space
          result[key] = `${value1} ${value2}`;
          break;
        case 'number':
          // Add numbers
          result[key] = value1 + value2;
          break;
        case 'object':
          // Recursively merge objects (ensure they are not null)
          if (value1 !== null && value2 !== null) {
            result[key] = fusion(value1, value2);
          } else {
            // If one is null, take the non-null or the second null
            result[key] = value2;
          }
          break;
        default:
          // For other matching types (boolean, symbol, undefined, function), take value2
          result[key] = value2;
          break;
      }
    } else {
      // Type mismatch: replace with the value of the second object
      result[key] = value2;
    }
  }

  return result;
}