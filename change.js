// const sourceObject = {
//   num: 42,
//   bool: true,
//   str: 'some text',
//   log: console.log,
// };

// Get a value from sourceObject by key
function get(key) {
  return sourceObject[key];
}

// Set a value in sourceObject by key
function set(key, value) {
  sourceObject[key] = value;
  return value;
}
