function findExpression(target) {
  if (target === 1) return '1'; // Already at 1

  // Queue holds objects: { value, path }
  const queue = [{ value: 1, path: '1' }];
  const visited = new Set([1]);

  while (queue.length > 0) {
    const { value, path } = queue.shift();

    // Try multiplying by 2
    const mulVal = value * 2;
    if (mulVal === target) return path + ' ' + mul2;
    if (mulVal < target && !visited.has(mulVal)) {
      visited.add(mulVal);
      queue.push({ value: mulVal, path: path + ' ' + mul2 });
    }

    // Try adding 4
    const addVal = value + 4;
    if (addVal === target) return path + ' ' + add4;
    if (addVal < target && !visited.has(addVal)) {
      visited.add(addVal);
      queue.push({ value: addVal, path: path + ' ' + add4 });
    }
  }

  // If target can't be reached
  return undefined;
}