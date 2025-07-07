// Special character string
const escapeStr = "`\\\/\"'";

// Frozen array
const arr = Object.freeze([4, '2']);

// Frozen nested object
const nested = Object.freeze({
  arr: Object.freeze([4, undefined, '2']),
  obj: Object.freeze({
    str: "nested string",
    num: 456,
    bool: false
  })
});

// Frozen main object
const obj = Object.freeze({
  str: "example string",
  num: 123,
  bool: true,
  undef: undefined,
  nested: nested
});

