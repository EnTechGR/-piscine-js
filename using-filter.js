// filterShortStateName: accepts an array of strings, and returns only those strings which contain less than 7 characters.
const filterShortStateName = (arr) => {
    return arr.filter(str => str.length < 7);
};

// filterStartVowel: accepts an array of strings, and returns only those that start with any vowel (a,e,i,o,u).
const filterStartVowel = (arr) => {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    return arr.filter(str => {
        if (str.length === 0) return false;
        return vowels.has(str.charAt(0).toLowerCase());
    });
};

// filter5Vowels: accepts an array of strings, and returns only those which contain at least 5 of any vowels (a,e,i,o,u).
const filter5Vowels = (arr) => {
    const vowels = 'aeiouAEIOU';
    return arr.filter(str => {
        let vowelCount = 0;
        for (const char of str) {
            if (vowels.includes(char)) {
                vowelCount++;
            }
        }
        return vowelCount >= 5;
    });
};

// filter1DistinctVowel: accepts an array of strings, and returns only those which contain only one distinct vowel (a,e,i,o,u).
const filter1DistinctVowel = (arr) => {
    const allVowels = new Set(['a', 'e', 'i', 'o', 'u']);
    return arr.filter(str => {
        const distinctVowelsInString = new Set();
        for (const char of str) {
            const lowerChar = char.toLowerCase();
            if (allVowels.has(lowerChar)) {
                distinctVowelsInString.add(lowerChar);
            }
        }
        // If there are vowels in the string, check if there's only one distinct vowel
        return distinctVowelsInString.size === 1;
    });
};

// multiFilter: accepts an array of objects, and returns only those which:
//     - the key 'capital' contains at least 8 characters.
//     - the key 'name' does not start with a vowel.
//     - the key 'tag' has at least one vowel.
//     - the key 'region' is not "South"
const multiFilter = (arr) => {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    return arr.filter(obj => {
        // Condition 1: capital contains at least 8 characters
        const condition1 = obj.capital && obj.capital.length >= 8;

        // Condition 2: name does not start with a vowel
        const condition2 = obj.name && !vowels.has(obj.name.charAt(0).toLowerCase());

        // Condition 3: tag has at least one vowel
        const condition3 = obj.tag && [...obj.tag].some(char => vowels.has(char.toLowerCase()));

        // Condition 4: region is not "South"
        const condition4 = obj.region && obj.region !== "South";

        return condition1 && condition2 && condition3 && condition4;
    });
};