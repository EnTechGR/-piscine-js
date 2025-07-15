// 1. citiesOnly: accepts an array of objects and returns an array of strings from the city key.
const citiesOnly = (arr) => {
    // Use map to iterate over each object in the array
    return arr.map(obj => obj.city);
};

// 2. upperCasingStates: accepts an array of strings, and returns a new array of strings.
// The returned array will be the same as the argument, except the first letter of every word must be capitalized.
const upperCasingStates = (arr) => {
    // Use map to iterate over each string in the array
    return arr.map(str => {
        // Split the string into words
        return str.split(' ')
                  // Map over each word to capitalize its first letter
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  // Join the words back into a single string
                  .join(' ');
    });
};

// 3. fahrenheitToCelsius: accepts an array of fahrenheit temperatures as strings,
// and returns an array of strings converted to celsius. Round down the result.
const fahrenheitToCelsius = (arr) => {
    // Use map to iterate over each temperature string
    return arr.map(tempStr => {
        // Extract the numeric part of the temperature string by removing '°F' and trimming spaces
        const fahrenheit = parseFloat(tempStr.replace('°F', '').trim());
        // Convert Fahrenheit to Celsius: C = (F - 32) * 5/9
        const celsius = Math.floor((fahrenheit - 32) * 5 / 9);
        // Return the result as a string with '°C'
        return `${celsius}°C`;
    });
};

// 4. trimTemp: accepts an array of objects, and returns a new array of objects with the same structure.
// The temperature strings must have their spaces removed in the new array.
const trimTemp = (arr) => {
    // Use map to iterate over each object in the array
    return arr.map(obj => {
        // Use the spread operator (...) to copy all existing properties from the original object
        // Then, override the 'temperature' property with its trimmed version
        return {
            ...obj,
            temperature: obj.temperature.replace(/\s/g, '')
        };
    });
};

// 5. tempForecasts: accepts an array of objects, and returns an array of formatted strings.
// Example: '38°Celsius in Pasadena, California'
const tempForecasts = (arr) => {
    // Use map to iterate over each object in the array
    return arr.map(obj => {
        // Trim spaces from the temperature string and convert to Celsius
        const trimmedTemp = obj.temperature.replace(/\s/g, '');
        const fahrenheit = parseFloat(trimmedTemp.replace('°F', ''));
        const celsius = Math.floor((fahrenheit - 32) * 5 / 9);

        // Capitalize the state name
        const capitalizedState = obj.state.split(' ')
                                       .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                       .join(' ');

        // Format the output string
        return `${celsius}°Celsius in ${obj.city}, ${capitalizedState}`;
    });
};