/**
 * defaultCurry: Curries two objects, merging them.
 * If a key exists in both objects, the value from the second object overrides the first.
 *
 * @param {object} obj1 The first object.
 * @returns {function(object): object} A curried function that takes the second object.
 */
const defaultCurry = (obj1) => (obj2) => {
  // Use spread syntax to merge objects. Properties from obj2 will override obj1.
  return { ...obj1, ...obj2 };
};

/**
 * mapCurry: Replicates the .map function for an object.
 * Applies a transformation function to each [key, value] pair of an object,
 * returning a new object with the transformed entries.
 *
 * @param {function([string, any]): [string, any]} transformFn The function to apply to each [key, value] pair.
 * It should return a new [key, value] pair.
 * @returns {function(object): object} A curried function that takes the object to map.
 */
const mapCurry = (transformFn) => (obj) => {
  // Get entries of the object, map them using the transformFn, and then
  // use Object.fromEntries to convert the array of entries back into an object.
  return Object.fromEntries(Object.entries(obj).map(transformFn));
};

/**
 * reduceCurry: Replicates the .reduce method for an object.
 * Applies a reducer function against an accumulator and each [key, value] pair
 * (from left to right) to reduce it to a single output value.
 *
 * @param {function(any, [string, any]): any} reducerFn The reducer function.
 * It takes the accumulator and the current [key, value] pair.
 * @returns {function(object, any): any} A curried function that takes the object and initial accumulator value.
 */
const reduceCurry = (reducerFn) => (obj, initialValue) => {
  // Get entries of the object and apply the reduce function.
  return Object.entries(obj).reduce(reducerFn, initialValue);
};

/**
 * filterCurry: Replicates the .filter method for an object.
 * Creates a new object with all entries that pass the test implemented by the provided function.
 *
 * @param {function([string, any]): boolean} predicateFn The function to test each [key, value] pair.
 * It should return true to keep the entry, false otherwise.
 * @returns {function(object): object} A curried function that takes the object to filter.
 */
const filterCurry = (predicateFn) => (obj) => {
  // Get entries of the object, filter them using the predicateFn, and then
  // use Object.fromEntries to convert the array of filtered entries back into an object.
  return Object.fromEntries(Object.entries(obj).filter(predicateFn));
};

// --- Using the curry functions with the personnel object ---

/**
 * reduceScore: Returns the total score of the people who use the force.
 * This function can have one additional parameter.
 * If `scoreParam` is a string (e.g., 'pilotingScore', 'shootingScore'), it sums that specific score type.
 * If `scoreParam` is a number, it uses that number as the initial accumulator value
 * and sums both pilotingScore and shootingScore for force users.
 *
 * @param {object} personnel The personnel object.
 * @param {string|number} scoreParam The type of score to sum (e.g., 'pilotingScore', 'shootingScore')
 * or the initial value for the reduction.
 * @returns {number} The total score.
 */
const reduceScore = (personnel, scoreParam = 'shootingScore') => {
  // First, filter for force users
  const forceUsers = filterCurry(([k, v]) => v.isForceUser)(personnel);

  let initialValueForReduction;
  let reducerFunction;

  if (typeof scoreParam === 'string') {
    // If scoreParam is a string, it's the scoreType, and initial value is 0
    initialValueForReduction = 0;
    reducerFunction = (acc, [k, v]) => acc + v[scoreParam];
  } else {
    // If scoreParam is a number, it's the initialValue, and we sum both scores
    initialValueForReduction = scoreParam; // Use the provided number as initial value
    reducerFunction = (acc, [k, v]) => acc + v.pilotingScore + v.shootingScore;
  }

  // Then, reduce their scores using the determined reducer function and initial value
  const totalScore = reduceCurry(reducerFunction)(forceUsers, initialValueForReduction);

  return totalScore;
};

/**
 * filterForce: Returns force users with shootingScores equal to or higher than 80.
 *
 * @param {object} personnel The personnel object.
 * @returns {object} An object containing only the filtered force users.
 */
const filterForce = (personnel) => {
  return filterCurry(([k, v]) => v.isForceUser && v.shootingScore >= 80)(personnel);
};

/**
 * mapAverage: Returns a new object with the property averageScore,
 * which is the average of the pilotingScore and shootingScore for each person.
 *
 * @param {object} personnel The personnel object.
 * @returns {object} A new object with averageScore added to each person's data.
 */
const mapAverage = (personnel) => {
  return mapCurry(([k, v]) => {
    const averageScore = (v.pilotingScore + v.shootingScore) / 2;
    return [k, { ...v, averageScore }]; // Return the original key and a new object with averageScore
  })(personnel);
};