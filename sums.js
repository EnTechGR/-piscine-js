function sums(n) {
  if (n === 0 || n === 1) return [];

  const result = [];

  function backtrack(remaining, path, start) {
    if (remaining === 0) {
      if (path.length > 1) {
        result.push([...path]);
      }
      return;
    }

    for (let i = start; i <= remaining; i++) {
      path.push(i);
      backtrack(remaining - i, path, i);
      path.pop();
    }
  }

  backtrack(n, [], 1);
  return result;
}
