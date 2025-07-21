/**
 * Processes an object of flag definitions to generate aliases and descriptions.
 * The 'help' flag has special behavior:
 * - It's always present in the alias output by default.
 * - When not present in the input, or present as a string (not an array),
 * it should return the descriptions of all *other* flags from the input,
 * preserving their original order. The 'help' flag itself will not be
 * included in this general description.
 * - When present in the input as an array (e.g., help: ['divide']), it
 * specifies the descriptions of only the flags passed in that array.
 *
 * @param {Object.<string, string|string[]>} inputFlags - An object where keys are flag names
 * and values are their descriptions (string) or an array of flag names for 'help'.
 * @returns {{alias: Object.<string, string>, description: string}} An object containing
 * the generated aliases and the formatted description string.
 */
function flags(inputFlags) {
  const aliases = {};
  const descriptionsMap = {}; // Stores full flag name to its description
  const descriptionLines = []; // Array to build the final description string

  // --- Step 1: Ensure 'help' flag is always present in aliases and define its default description ---
  const defaultHelpDescription = 'display help for commands';
  descriptionsMap['help'] = defaultHelpDescription;
  aliases['h'] = 'help';

  let helpSpecifiedAsArray = false; // Tracks if 'help' was provided as an array for filtering
  let flagsToDescribe = []; // Used if help is specified as an array in the input

  // --- Step 2: Process input flags to build aliases and descriptionsMap ---
  for (const flagName in inputFlags) {
    if (Object.prototype.hasOwnProperty.call(inputFlags, flagName)) {
      const value = inputFlags[flagName];

      if (flagName === 'help') {
        if (Array.isArray(value)) {
          helpSpecifiedAsArray = true;
          // If help is an array, these are the only flags to describe
          flagsToDescribe = value;
        } else if (typeof value === 'string') {
          // If help is a string, it's just a description for help itself,
          // but doesn't trigger filtering behavior.
          descriptionsMap['help'] = value;
        }
        // No new alias needed here, 'h' is already set
      } else {
        // For other flags, create alias and store description
        const aliasChar = flagName.charAt(0);
        aliases[aliasChar] = flagName;
        descriptionsMap[flagName] = value;
      }
    }
  }

  // --- Step 3: Determine which flags to include in the description string ---
  let flagsForOutputDescription = [];

  if (helpSpecifiedAsArray && flagsToDescribe.length > 0) {
    // Case 1: 'help' was specified as an array (e.g., help: ['divide'])
    // Only describe the flags listed in 'flagsToDescribe'.
    flagsForOutputDescription = flagsToDescribe;
  } else {
    // Case 2: 'help' was not specified as an array (either absent or a string value).
    // Or the input object is empty.
    // Describe all flags *from the input* (excluding 'help' itself), in their original order.
    // If input is empty, this loop won't add anything, resulting in an empty description.
    for (const flagName in inputFlags) {
        if (Object.prototype.hasOwnProperty.call(inputFlags, flagName) && flagName !== 'help') {
            flagsForOutputDescription.push(flagName);
        }
    }
  }

  // --- Step 4: Build the formatted description string ---
  for (const flagName of flagsForOutputDescription) {
    // Find the alias for the current flagName
    const aliasChar = Object.keys(aliases).find(key => aliases[key] === flagName);
    const description = descriptionsMap[flagName];

    // Only add to description if both alias and description are found for the flag
    if (aliasChar && description) {
      descriptionLines.push(`-${aliasChar}, --${flagName}: ${description}`);
    }
  }

  return {
    alias: aliases,
    description: descriptionLines.join('\n'),
  };
}