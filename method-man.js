// Splits a string into an array of words
function words(str) {
  return str.split(' ');
}

// Joins an array of words into a sentence
function sentence(arr) {
  return arr.join(' ');
}

// Converts a string to upper case
function yell(str) {
  return str.toUpperCase();
}

// Converts a string to lower case and surrounds it with asterisks
function whisper(str) {
  return `*${str.toLowerCase()}*`;
}

// Capitalizes the first letter, rest in lower case
function capitalize(str) {
  if (!str) return '';
  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}
