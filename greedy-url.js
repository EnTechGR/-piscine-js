/**
 * Extracts all valid HTTP/HTTPS URLs from a given string.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of extracted URLs.
 */
function getURL(dataSet) {
  // Regular expression to match http or https URLs.
  // It looks for 'http://' or 'https://' followed by characters typically found in URLs.
  // This character set includes alphanumeric, and common URL symbols like -._~:/?#[]@!$&'()*+,;%=
  // It explicitly excludes whitespace to prevent over-matching.
  const urlRegex = /(https?:\/\/[a-zA-Z0-9\-\._~:/?#\[\]@!$&'()*+,;%=]+)/g;
  const matches = dataSet.match(urlRegex);
  // If no matches are found, return an empty array.
  return matches || [];
}

/**
 * Counts the number of query parameters in a given URL string.
 *
 * @param {string} urlString The URL string.
 * @returns {number} The number of query parameters.
 */
function countQueryParams(urlString) {
  const queryStartIndex = urlString.indexOf('?');
  if (queryStartIndex === -1) {
    return 0; // No query string
  }

  const queryString = urlString.substring(queryStartIndex + 1);
  if (queryString === '') {
    return 0; // Empty query string (e.g., "http://example.com?")
  }

  // Split by '&' to get individual key=value pairs
  const params = queryString.split('&');

  // Filter out empty strings or malformed parameters (e.g., "key=" or "=value")
  // A valid parameter must contain an '=' and have a non-empty key part.
  const validParams = params.filter(param => {
    const parts = param.split('=');
    return parts.length >= 2 && parts[0].trim() !== ''; // Ensure key exists and is not empty
  });

  return validParams.length;
}


/**
 * Extracts URLs from a dataSet that have at least 3 query parameters.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of URLs with at least 3 query parameters.
 */
function greedyQuery(dataSet) {
  const allUrls = getURL(dataSet);
  const result = [];

  for (const url of allUrls) {
    const paramCount = countQueryParams(url);
    if (paramCount >= 3) {
      result.push(url);
    }
  }
  return result;
}

/**
 * Extracts URLs from a dataSet that have at least 2, but not more than 3 query parameters.
 *
 * @param {string} dataSet The input string containing URLs.
 * @returns {string[]} An array of URLs with 2 or 3 query parameters.
 */
function notSoGreedy(dataSet) {
  const allUrls = getURL(dataSet);
  const result = [];

  for (const url of allUrls) {
    const paramCount = countQueryParams(url);
    if (paramCount >= 2 && paramCount <= 3) {
      result.push(url);
    }
  }
  return result;
}

// Example Usage (for demonstration purposes, not part of the required output)
/*
const dataSet = "qqq http:// qqqq q qqqqq https://something.com/hello qqqqqqq qhttp://example.com/hello?you=something&something=you&another=one&four=param https://test.com/path?a=1&b=2 http://another.org/page?x=y&p=q&r=s http://hummm/how?how=come&same=[123,21]&you=nextperson http://www.example.com/mypage.html?crcat=test&crsource=test&crkw=buy-a-loteasy http://example.com/path?name=Branch&products=[Journeys,Email,Universal%20Ads]interact https://192.168.1.123?something=nothing&pro=[23] https://www.notherExample.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot&id=3&qwe=ty http://www.example.com/catalog.asp?itemid=232&template=fresh&crcat=ppc&crsource=google&crkw=buy-a-lot";

console.log("All URLs:", getURL(dataSet));
console.log("Greedy Query (>= 3 params):", greedyQuery(dataSet));
console.log("Not So Greedy (2-3 params):", notSoGreedy(dataSet));
*/
