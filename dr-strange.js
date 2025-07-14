/**
 * Calculates the weekday in a new 14-day week format.
 * The epoch for this new week is '0001-01-01', which is a Monday.
 *
 * @param {Date} date The date object to determine the new weekday for.
 * @returns {string} The weekday as a string (e.g., 'Monday', 'secondTuesday').
 */
function addWeek(date) {
    // Define the epoch date for our new 14-day week.
    // Using 'T00:00:00Z' ensures UTC and avoids local timezone offsets affecting day calculation.
    const epochDate = new Date('0001-01-01T00:00:00Z');

    // Define the names of the 14 days in our new week.
    const weekdays = [
        'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
        'secondMonday', 'secondTuesday', 'secondWednesday', 'secondThursday', 'secondFriday', 'secondSaturday', 'secondSunday'
    ];

    // Calculate the difference in milliseconds between the given date and the epoch date.
    // We get the UTC milliseconds to ensure consistent day calculation regardless of local timezone.
    const diffTime = date.getTime() - epochDate.getTime();

    // Convert the difference from milliseconds to days.
    // 1000 ms/s * 60 s/min * 60 min/hr * 24 hr/day
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Calculate the index within our 14-day week cycle.
    // The modulo operator (%) handles both positive and negative differences correctly for the cycle.
    // Adding 14 and then taking modulo 14 handles potential negative results from `diffDays % 14` gracefully,
    // ensuring the index is always positive.
    const dayIndex = (diffDays % 14 + 14) % 14;

    // Return the corresponding weekday name.
    return weekdays[dayIndex];
}

/**
 * Modifies the time (hour, minute, second) of a given Date object.
 *
 * @param {object} params - The parameters for time travel.
 * @param {Date} params.date - The original Date object.
 * @param {number} params.hour - The new hour to set.
 * @param {number} params.minute - The new minute to set.
 * @param {number} params.second - The new second to set.
 * @returns {Date} A new Date object with the modified time.
 */
function timeTravel({ date, hour, minute, second }) {
    // Create a new Date object from the provided date to avoid modifying the original.
    const newDate = new Date(date);

    // Set the hour, minute, and second components of the new Date object.
    newDate.setHours(hour);
    newDate.setMinutes(minute);
    newDate.setSeconds(second);

    // Return the modified Date object.
    return newDate;
}