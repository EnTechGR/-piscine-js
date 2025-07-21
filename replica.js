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
                let targetValue = target[key]; // Use let for targetValue as it might be reassigned

                // Handle specific built-in object types that should not be deeply merged
                if (sourceValue instanceof RegExp || sourceValue instanceof Date) {
                    target[key] = sourceValue; // Assign directly
                }
                // Deep copy for plain objects and arrays
                else if (sourceValue !== null && typeof sourceValue === 'object') {
                    // Check if the targetValue is fundamentally different in type from sourceValue
                    // (e.g., target is array, source is object; or target is object, source is array)
                    const targetIsArray = Array.isArray(targetValue);
                    const sourceIsArray = Array.isArray(sourceValue);

                    if (typeof targetValue !== 'object' || targetValue === null ||
                        (sourceIsArray && !targetIsArray) || (!sourceIsArray && targetIsArray)) {
                        // If types are fundamentally different or targetValue is not an object,
                        // overwrite target[key] with a new object/array of the correct type.
                        target[key] = sourceIsArray ? [] : {};
                        // Update targetValue reference to the newly created object/array
                        targetValue = target[key];
                    }

                    // Now, deep merge the sourceValue into the (potentially new) targetValue
                    if (sourceIsArray) {
                        // Clear the target array to prevent old elements from persisting if source is shorter
                        targetValue.length = 0;
                        sourceValue.forEach((item, index) => {
                            if (item !== null && typeof item === 'object') {
                                // Recursively call replica for nested objects/arrays within the array
                                targetValue[index] = replica(Array.isArray(item) ? [] : {}, item);
                            } else {
                                // Primitive value in array, assign directly
                                targetValue[index] = item;
                            }
                        });
                    } else {
                        // If sourceValue is a plain object, recursively deep merge
                        replica(targetValue, sourceValue);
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