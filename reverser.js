/**
 * Reverses a string or an array.
 * This function mimics the behavior of Array.prototype.reverse() without using it.
 *
 * @param {string|Array<any>} input - The string or array to be reversed.
 * @returns {string|Array<any>} The reversed string or array.
 */
function reverse(input) {
    // Check if the input is an array
    const isArray = Array.isArray(input);
    let arr;

    // If it's a string, convert it to an array of characters
    if (typeof input === 'string') {
        arr = input.split('');
    } else if (isArray) {
        // If it's an array, create a shallow copy to avoid modifying the original
        arr = [...input];
    } else {
        // Handle invalid input types
        console.error("Input must be a string or an array.");
        return input; // Return original input for unsupported types
    }

    let left = 0;
    let right = arr.length - 1;

    // Loop until the left pointer crosses or meets the right pointer
    while (left < right) {
        // Swap elements at the left and right pointers
        const temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;

        // Move pointers towards the center
        left++;
        right--;
    }

    // If the original input was a string, join the characters back into a string
    if (typeof input === 'string') {
        return arr.join('');
    } else {
        // Otherwise, return the reversed array
        return arr;
    }
}