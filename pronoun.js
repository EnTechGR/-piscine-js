function pronoun(str) {
  const pronouns = ['i', 'you', 'he', 'she', 'it', 'they', 'we'];
  const result = {};
  const words = str.toLowerCase().match(/\b\w+\b/g); // Get all words and convert to lowercase

  if (!words) {
    return result; // Return empty object if no words found
  }

  for (let i = 0; i < words.length; i++) {
    const currentWord = words[i];

    if (pronouns.includes(currentWord)) {
      // Initialize pronoun in result if not already present
      if (!result[currentWord]) {
        result[currentWord] = { word: [], count: 0 };
      }
      result[currentWord].count++;

      // Check the next word if it exists
      if (i + 1 < words.length) {
        const nextWord = words[i + 1];
        // Add the next word to the 'word' array if it's not a pronoun
        if (!pronouns.includes(nextWord)) {
          result[currentWord].word.push(nextWord);
        }
      }
    }
  }
  return result;
}