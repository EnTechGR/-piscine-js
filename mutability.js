// const person = {
//   name: "Alice",
//   age: 30,
//   country: "US"
// };

// Clone using shallow copy
const clone1 = { ...person };
const clone2 = Object.assign({}, person);

// Reference to the same object
const samePerson = person;

// Mutate original object
person.age += 1;
person.country = 'FR';