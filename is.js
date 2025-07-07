const is = {
  num: value => typeof value === 'number' && !isNaN(value),
  nan: value => typeof value === 'number' && isNaN(value),
  str: value => typeof value === 'string',
  bool: value => typeof value === 'boolean',
  undef: value => value === undefined,
  def: value => value !== undefined,
  arr: value => Array.isArray(value),
  obj: value =>
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    !(value instanceof Function),
  fun: value => typeof value === 'function',
  truthy: value => !!value,
  falsy: value => !value
};
