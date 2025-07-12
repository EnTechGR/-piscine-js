function isValidOctet(octetStr) {
    if (octetStr.length > 1 && octetStr.startsWith('0')) return false;
    const octet = parseInt(octetStr, 10);
    return !isNaN(octet) && octet >= 0 && octet <= 255;
}

function isValidIP(ipStr) {
    const parts = ipStr.split('.');
    if (parts.length !== 4) return false;
    return parts.every(isValidOctet);
}

function isValidPort(portStr) {
    if (portStr === undefined) return true;
    if (portStr.length > 1 && portStr.startsWith('0')) return false;
    const port = parseInt(portStr, 10);
    return !isNaN(port) && port >= 0 && port <= 65535;
}

function findIP(text) {
    const validIPs = [];
    const ipPortRegex = /\b(\d{1,3}(?:\.\d{1,3}){3})(?::(\d+))?\b/g;

    let match;
    while ((match = ipPortRegex.exec(text)) !== null) {
        const fullMatch = match[0];
        const ipPart = match[1];
        const portPart = match[2];

        if (isValidIP(ipPart) && isValidPort(portPart)) {
            validIPs.push(fullMatch);
        }
    }

    return validIPs;
}
