// fake `getJSON` function (provided, not submitted)
// let getJSON = async (url) => url;

/**
 * Queries two server URLs (main and backup) concurrently and returns the result
 * from the fastest responding server.
 *
 * @param {string} serverName - The base name of the server (e.g., "web", "image").
 * @param {string} q - The query string provided by the user.
 * @returns {Promise<string>} A promise that resolves with the URL string from the fastest server.
 */
const queryServers = async (serverName, q) => {
  // Encode the query string to be URL-safe.
  // The test cases imply that `q` is directly inserted, but for robustness,
  // encodeURIComponent is used. If spaces were to be converted to '+',
  // an additional .replace(/%20/g, '+') would be needed, but the current
  // test setup doesn't require it for ctx.r.
  const encodedQ = encodeURIComponent(q);

  // Construct the main and backup server URLs.
  const mainUrl = `/${serverName}?q=${encodedQ}`;
  const backupUrl = `/${serverName}_backup?q=${encodedQ}`;

  // Use Promise.race to return the result of the first promise that settles (resolves or rejects).
  // In this case, getJSON always resolves with the URL string.
  return Promise.race([
    getJSON(mainUrl),
    getJSON(backupUrl)
  ]);
};

/**
 * Performs a "Gougle" search by concurrently querying "web", "image", and "video" servers.
 * It enforces an 80-millisecond timeout for the entire operation.
 *
 * @param {string} q - The search query string.
 * @returns {Promise<Object>} A promise that resolves with an object containing
 * results from each server (e.g., { web: "...", image: "...", video: "..." }).
 * If the operation exceeds 80ms, it rejects with Error('timeout').
 */
const gougleSearch = async (q) => {
  // Create promises for querying each server type.
  const webPromise = queryServers('web', q);
  const imagePromise = queryServers('image', q);
  const videoPromise = queryServers('video', q);

  // Create a timeout promise that rejects after 80 milliseconds.
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('timeout'));
    }, 80);
  });

  // Use Promise.race to race the collective server queries against the timeout.
  // Promise.all waits for all server queries to complete.
  // If timeoutPromise rejects first, Promise.race will reject with 'timeout'.
  return Promise.race([
    Promise.all([
      webPromise,
      imagePromise,
      videoPromise
    ]).then(([webResult, imageResult, videoResult]) => {
      // If Promise.all resolves first, format the results into an object.
      return {
        web: webResult,
        image: imageResult,
        video: videoResult
      };
    }),
    timeoutPromise
  ]);
};
