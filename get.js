function get(src, path) {
    if (path === '') {
        return src;
    }
    const keys = path.split('.');
    let currentValue = src;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (currentValue === null || typeof currentValue !== 'object' || !currentValue.hasOwnProperty(key)) {
            return undefined;
        }
        currentValue = currentValue[key];
    }
    return currentValue;
}