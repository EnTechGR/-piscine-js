// normal: matches with the expression 'hi' anywhere in the string.
const normal = /hi/;

// begin: matches with the expression 'hi', only when it is at the beginning of the string.
// The '^' anchor asserts position at the start of the string.
const begin = /^hi/;

// end: matches with the expression 'hi', only when it is at the end of the string.
// The '$' anchor asserts position at the end of the string.
const end = /hi$/;

// beginEnd: matches with the expression 'hi', only when the string is exactly 'hi'.
// Both '^' and '$' are used to ensure the entire string matches 'hi' and nothing else.
const beginEnd = /^hi$/;