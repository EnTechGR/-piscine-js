/**
 * The `replica` function performs a deep assignment (deep merge) of properties
 * from one or more source objects into a target object. It avoids shallow copies
 * by recursively cloning nested objects and arrays.
 *
 * @param {object} target - The object to which properties will be assigned.
 * If not an object or null, it will be initialized as an empty object.
 * @param {...object} sources - One or more source objects whose properties will be copied.
 * @returns {object} The modified target object with deeply assigned properties.
 */
function replica(target, ...sources) {
    // Ensure target is an object; if not, initialize it as an empty object
    if (typeof target !== 'object' || target === null) {
        target = {};
    }

    sources.forEach(source => {
        // Skip if source is not an object or is null
        if (typeof source !== 'object' || source === null) {
            return;
        }

        for (const key in source) {
            // Ensure the property belongs to the object itself, not its prototype chain
            if (Object.prototype.hasOwnProperty.call(source, key)) {
                const sourceValue = source[key];
                const targetValue = target[key];

                // Handle specific built-in object types that should not be deeply merged
                if (sourceValue instanceof RegExp || sourceValue instanceof Date) {
                    target[key] = sourceValue; // Assign directly
                }
                // Deep copy for plain objects and arrays
                else if (sourceValue !== null && typeof sourceValue === 'object') {
                    if (Array.isArray(sourceValue)) {
                        // If sourceValue is an array, deep copy its elements
                        // Initialize target[key] as an array if it's not already
                        target[key] = Array.isArray(targetValue) ? targetValue : [];
                        // Clear the target array to prevent old elements from persisting if source is shorter
                        target[key].length = 0;
                        sourceValue.forEach((item, index) => {
                            if (item !== null && typeof item === 'object') {
                                // Recursively call replica for nested objects/arrays within the array
                                target[key][index] = replica(Array.isArray(item) ? [] : {}, item);
                            } else {
                                // Primitive value in array, assign directly
                                target[key][index] = item;
                            }
                        });
                    } else {
                        // If sourceValue is a plain object, recursively deep merge
                        // Initialize target[key] as an object if it's not already
                        target[key] = replica(targetValue, sourceValue);
                    }
                } else {
                    // Primitive value, assign directly
                    target[key] = sourceValue;
                }
            }
        }
    });

    return target;
}