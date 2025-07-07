/**
 * Simple string hashing function.
 * This function takes a string and returns a consistent, short hash string.
 * @param {string} str The string to hash.
 * @returns {string} The computed hash as a base-36 string.
 */
function hashCode(str) {
  let hash = 0;
  if (str.length === 0) return '0';
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char; // eslint-disable-line no-bitwise
    hash |= 0; // Convert to 32bit integer
  }
  // Convert to positive integer and then to base 36 string
  return (hash >>> 0).toString(36); // eslint-disable-line no-bitwise
}

/**
 * Creates a new block in the blockchain.
 * Each block contains its index, a computed hash, the data it holds,
 * and a reference to the previous block. It also provides a `chain` method
 * to easily create the next block.
 *
 * @param {object} data Any valid JSON data to be stored in the block.
 * @param {object} [prev] The previous block in the chain. If not provided,
 * the genesis block will be used.
 * @param {number} prev.index The index of the previous block.
 * @param {string} prev.hash The hash of the previous block.
 * @returns {object} A new block object with properties: index, hash, data, prev, and chain.
 */
function blockChain(data, prev) {
  // Define the genesis block if no previous block is provided.
  const genesisBlock = { index: 0, hash: '0' };
  const previousBlock = prev || genesisBlock;

  // Calculate the index of the new block.
  const index = previousBlock.index + 1;

  // Stringify the data for hashing.
  const stringifiedData = JSON.stringify(data);

  // Compute the hash for the new block.
  // The hash is based on the new block's index, the previous block's hash,
  // and the stringified data of the new block.
  const hashInput = `${index}${previousBlock.hash}${stringifiedData}`;
  const hash = hashCode(hashInput);

  // Create the block object.
  const block = {
    index: index,
    hash: hash,
    data: data,
    prev: previousBlock,
    /**
     * Creates the next block in the chain, using the current block as the previous one.
     * @param {object} newData Any valid JSON data for the next block.
     * @returns {object} The newly created block.
     */
    chain: function(newData) {
      return blockChain(newData, block);
    }
  };

  return block;
}