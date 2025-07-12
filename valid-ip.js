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
    const ipSeen = new Set(); // track raw IPs (to prevent duplicates)

    const regex = /\b(\d{1,3}(?:\.\d{1,3}){3})(?::(\d+))?\b/g;
    let match;

    while ((match = regex.exec(text)) !== null) {
        const [fullMatch, ipPart, portPart] = match;

        if (isValidIP(ipPart) && isValidPort(portPart)) {
            const key = ipPart; // dedupe based on IP only
            const hasPort = portPart !== undefined;

            // If it's the first time we've seen this IP, or it's the ported version, store it
            if (!ipSeen.has(key) || hasPort) {
                // If a ported version comes after an unported one, replace it
                const existingIndex = validIPs.findIndex(ip => ip.startsWith(ipPart));
                if (existingIndex !== -1) {
                    validIPs.splice(existingIndex, 1); // remove older version
                }
                validIPs.push(fullMatch);
                ipSeen.add(key);
            }
        }
    }

    return validIPs;
}
