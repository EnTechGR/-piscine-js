/**
 * Checks if a given string represents a valid octet (0-255) for an IP address,
 * ensuring no leading zeros unless the octet itself is '0'.
 * @param {string} octetStr The string to validate as an octet.
 * @returns {boolean} True if the string is a valid octet, false otherwise.
 */
function isValidOctet(octetStr) {
    // Check for leading zeros: '01' is invalid, but '0' is valid.
    if (octetStr.length > 1 && octetStr.startsWith('0')) {
        return false;
    }
    const octet = parseInt(octetStr, 10);
    // Check if the parsed number is within the valid range (0-255) and is not NaN.
    return !isNaN(octet) && octet >= 0 && octet <= 255;
}

/**
 * Checks if a given string represents a valid IPv4 address.
 * An IPv4 address consists of four octets separated by dots.
 * Each octet must be valid (0-255, no leading zeros except for '0').
 * @param {string} ipStr The string to validate as an IPv4 address.
 * @returns {boolean} True if the string is a valid IPv4 address, false otherwise.
 */
function isValidIP(ipStr) {
    const parts = ipStr.split('.');
    // An IPv4 address must have exactly four parts.
    if (parts.length !== 4) {
        return false;
    }
    // Validate each part as a valid octet.
    for (const part of parts) {
        if (!isValidOctet(part)) {
            return false;
        }
    }
    return true;
}

/**
 * Checks if a given string represents a valid TCP port number (0-65535).
 * Ensures no leading zeros unless the port itself is '0'.
 * @param {string | undefined} portStr The string to validate as a port number.
 * Can be undefined if no port is present.
 * @returns {boolean} True if the string is a valid port, false otherwise.
 */
function isValidPort(portStr) {
    // If no port string is provided, it's considered valid (optional port).
    if (portStr === undefined) {
        return true;
    }
    // Check for leading zeros in the port number (e.g., ":080" is invalid).
    if (portStr.length > 1 && portStr.startsWith('0')) {
        return false;
    }
    const port = parseInt(portStr, 10);
    // Check if the parsed number is within the valid range (0-65535) and is not NaN.
    return !isNaN(port) && port >= 0 && port <= 65535;
}

/**
 * Finds and returns an array of valid IP addresses (IPv4) from a given string.
 * These addresses may or may not have a port number.
 * Valid IP addresses follow the x.x.x.x format where x is 0-255, without leading zeros
 * (except for '0' itself). Port numbers, if present, must be between 0 and 65535.
 *
 * This version strictly adheres to the explicit rules for IP and port validation,
 * returning all valid matches found in the order they appear.
 *
 * @param {string} text The input string to search for IP addresses.
 * @returns {string[]} An array of valid IP addresses found in the string,
 * including their port if present (e.g., "192.168.1.1:8080").
 */
function findIP(text) {
    const validIPs = [];
    // Regular expression to find potential IP addresses with an optional port.
    // \b: Word boundary to ensure we match whole IP addresses.
    // (\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}): Captures the IP address part (e.g., "192.168.1.1").
    // (?: :(\d+))?: Non-capturing group for the optional port part.
    //   :: Matches the colon separator.
    //   (\d+): Captures the port number (e.g., "8080").
    // g: Global flag to find all occurrences in the string.
    const ipPortRegex = /\b(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})(?::(\d+))?\b/g;

    let match;
    // Iterate through all matches found by the regex.
    while ((match = ipPortRegex.exec(text)) !== null) {
        const fullMatch = match[0];   // The entire matched string (e.g., "192.168.1.1:8080")
        const ipPart = match[1];      // The captured IP address string (e.g., "192.168.1.1")
        const portPart = match[2];    // The captured port string (e.g., "8080") or undefined

        // Validate both the IP part and the optional port part.
        if (isValidIP(ipPart) && isValidPort(portPart)) {
            validIPs.push(fullMatch);
        }
    }
    return validIPs;
}
