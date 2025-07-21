/**
 * Filters the entries of an object based on a provided predicate function.
 * The predicate function receives an array [key, value] for each entry.
 *
 * @param {object} obj The input object to filter.
 * @param {function([string, any]): boolean} predicate The function to test each entry.
 * @returns {object} A new object containing only the entries for which the predicate returned true.
 */
const filterEntries = (obj, predicate) => {
  return Object.fromEntries(
    Object.entries(obj).filter(predicate)
  );
};

/**
 * Maps the entries of an object to new entries based on a provided mapping function.
 * The mapping function receives an array [key, value] for each entry and should return a new [key, value] array.
 *
 * @param {object} obj The input object to map.
 * @param {function([string, any]): [string, any]} mapper The function to transform each entry.
 * @returns {object} A new object with the transformed entries.
 */
const mapEntries = (obj, mapper) => {
  return Object.fromEntries(
    Object.entries(obj).map(mapper)
  );
};

/**
 * Reduces the entries of an object to a single value.
 * The reducer function receives the accumulator and an array [key, value] for each entry.
 *
 * @param {object} obj The input object to reduce.
 * @param {function(any, [string, any]): any} reducer The function to execute on each entry.
 * @param {any} initialValue The initial value of the accumulator.
 * @returns {any} The single value that results from the reduction.
 */
const reduceEntries = (obj, reducer, initialValue) => {
  return Object.entries(obj).reduce(reducer, initialValue);
};

/**
 * Calculates the total calories of all items in a grocery cart.
 *
 * @param {object} cart An object representing the grocery cart, where keys are item names and values are quantities in grams.
 * @returns {number} The total calories in the cart.
 */
const totalCalories = (cart) => {
  const total = reduceEntries(
    cart,
    (acc, [itemName, grams]) => {
      const nutrition = nutritionDB[itemName];
      if (nutrition) {
        // Calculate calories per 100 grams and multiply by actual grams
        return acc + (nutrition.calories / 100) * grams;
      }
      return acc; // If item not found in DB, skip it
    },
    0 // Initial total calories
  );
  // Round to one decimal place to avoid floating-point precision issues
  return parseFloat(total.toFixed(1));
};

/**
 * Filters the grocery cart to include only items that have less than 50 grams of carbs
 * after calculating the total amount for the given quantity.
 *
 * @param {object} cart An object representing the grocery cart.
 * @returns {object} A new object containing only the low-carb items.
 */
const lowCarbs = (cart) => {
  return filterEntries(
    cart,
    ([itemName, grams]) => {
      const nutrition = nutritionDB[itemName];
      if (nutrition) {
        // Calculate total carbs for the given grams
        const totalCarbs = (nutrition.carbs / 100) * grams;
        return totalCarbs < 50;
      }
      return false; // If item not found in DB, it's not considered low-carb
    }
  );
};

/**
 * Calculates the full nutritional breakdown for each item in the grocery cart.
 *
 * @param {object} cart An object representing the grocery cart.
 * @returns {object} A new object where each key is an item name and its value is an object
 * containing the calculated nutritional facts (calories, protein, carbs, etc.)
 * for the quantity specified in the cart.
 */
const cartTotal = (cart) => {
  return mapEntries(
    cart,
    ([itemName, grams]) => {
      const nutrition = nutritionDB[itemName];
      const calculatedNutrition = {};

      if (nutrition) {
        // Iterate over each nutritional fact and calculate its amount for the given grams
        for (const nutrient in nutrition) {
          if (Object.prototype.hasOwnProperty.call(nutrition, nutrient)) {
            // Round each nutrient value to three decimal places and parse to float
            const value = (nutrition[nutrient] / 100) * grams;
            calculatedNutrition[nutrient] = parseFloat(value.toFixed(3));
          }
        }
      }
      return [itemName, calculatedNutrition];
    }
  );
};
