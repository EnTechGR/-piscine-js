const arrToSet = (arr) => {
            return new Set(arr);
        };

        // Function to convert an Array to a String
        // Takes an array as input and returns a string by concatenating all elements without a separator.
        const arrToStr = (arr) => {
            return arr.join('');
        };

        // Function to convert a Set to an Array
        // Takes a Set as input and returns a new Array containing all elements from the Set.
        const setToArr = (set) => {
            return Array.from(set);
        };

        // Function to convert a Set to a String
        // Takes a Set as input and returns a string by concatenating all elements without a separator.
        const setToStr = (set) => {
            return Array.from(set).join('');
        };

        // Function to convert a String to an Array
        // Takes a string as input and returns a new Array where each character of the string is an element.
        const strToArr = (str) => {
            return str.split('');
        };

        // Function to convert a String to a Set
        // Takes a string as input and returns a new Set containing unique characters from the string.
        const strToSet = (str) => {
            return new Set(str);
        };

        // Function to convert a Map to an Object
        // Takes a Map as input and returns a new Object where Map keys become Object keys and Map values become Object values.
        const mapToObj = (map) => {
            const obj = {};
            for (let [key, value] of map) {
                obj[key] = value;
            }
            return obj;
        };

        // Function to convert an Object to an Array
        // Takes an Object as input and returns a new Array containing all the values of the Object's own enumerable properties.
        const objToArr = (obj) => {
            return Object.values(obj);
        };

        // Function to convert an Object to a Map
        // Takes an Object as input and returns a new Map where Object keys become Map keys and Object values become Map values.
        const objToMap = (obj) => {
            return new Map(Object.entries(obj));
        };

        // Function to convert an Array to an Object
        // Takes an Array as input and returns a new Object where array indices become string keys and array elements become values.
        const arrToObj = (arr) => {
            // Object.assign({}, arr) creates an object where array indices become keys.
            return Object.assign({}, arr);
        };

        // Function to convert a String to an Object
        // Takes a string as input and returns a new Object where string indices become string keys and characters become values.
        const strToObj = (str) => {
            // Convert string to array of characters, then to an object.
            return Object.assign({}, str.split(''));
        };

        // Function to return a specific type value for advanced types like Map and Set
        // Unlike typeof, this function provides more granular type information.
        const superTypeOf = (value) => {
            // Get the internal [[Class]] property of the object.
            // Example: for a Map, it returns "[object Map]".
            const typeString = Object.prototype.toString.call(value);

            // Extract the type name from the string (e.g., "Map" from "[object Map]").
            const typeName = typeString.substring(
                typeString.indexOf(' ') + 1,
                typeString.indexOf(']')
            );

            // Handle specific cases for null and undefined as they return "Object" and "Undefined" respectively
            // from Object.prototype.toString, but we want "null" and "undefined".
            if (value === null) {
                return 'null';
            } else if (value === undefined) {
                return 'undefined';
            }

            // Return the extracted type name.
            return typeName;
        };