function isValidOctet(octetStr) {
    if (octetStr.length > 1 && octetStr.startsWith('0')) return false;
    const octet = parseInt(octetStr, 10);
    return !isNaN(octet) && octet >= 0 && octet <= 255;
}

function isValidIP(ipStr) {
    const parts = ipStr.split('.');
    return parts.length === 4 && parts.every(isValidOctet);
}

function isValidPort(portStr) {
    if (portStr === undefined) return true;
    if (portStr.length > 1 && portStr.startsWith('0')) return false;
    const port = parseInt(portStr, 10);
    return !isNaN(port) && port >= 0 && port <= 65535;
}

function findIP(text) {
    const validIPs = [];
    const seen = new Set(); // track full matches to prevent exact duplicates

    // More comprehensive regex to match IP addresses with optional ports
    const regex = /(?:^|[^.\d])(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})(?::(\d{1,5}))?(?=[^.\d]|$)/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
        const [, ipPart, portPart] = match;

        if (isValidIP(ipPart) && isValidPort(portPart)) {
            const fullMatch = portPart ? `${ipPart}:${portPart}` : ipPart;
            
            // Only add if we haven't seen this exact match before
            if (!seen.has(fullMatch)) {
                validIPs.push(fullMatch);
                seen.add(fullMatch);
            }
        }
    }

    return validIPs;
}