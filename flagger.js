/**
 * Processes an object of flag definitions to generate aliases and descriptions.
 * The 'help' flag has special behavior:
 * - It's always present by default.
 * - If 'help' is not provided in the input, it should return the description of all flags.
 * - If 'help' is provided as an array (e.g., ['divide']), it specifies the descriptions
 * of the flags that are passed to 'help'.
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

  // --- Step 1: Ensure 'help' flag is always present and define its default description ---
  const defaultHelpDescription = 'display help for commands';
  descriptionsMap['help'] = defaultHelpDescription;
  aliases['h'] = 'help';

  let helpSpecified = false;
  let flagsToDescribe = []; // Used if help is specified in the input

  // --- Step 2: Process input flags to build aliases and descriptionsMap ---
  for (const flagName in inputFlags) {
    if (Object.prototype.hasOwnProperty.call(inputFlags, flagName)) {
      const value = inputFlags[flagName];

      if (flagName === 'help') {
        helpSpecified = true;
        if (Array.isArray(value)) {
          // If help is an array, these are the only flags to describe
          flagsToDescribe = value;
        } else if (typeof value === 'string') {
          // If help is a string, it's just a description for help itself
          descriptionsMap['help'] = value;
        }
        // No alias needed here, 'h' is already set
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

  if (helpSpecified && flagsToDescribe.length > 0) {
    // If help was specified with an array, only describe those flags
    flagsForOutputDescription = flagsToDescribe;
  } else if (Object.keys(inputFlags).length === 0) {
    // If the input object is completely empty, and 'help' wasn't explicitly
    // used to filter, then the description should be empty as per the test case.
    flagsForOutputDescription = [];
  } else {
    // If help was not specified, or was specified but not as an array,
    // describe all available flags (including the default 'help')
    // Sort them alphabetically for consistent output
    flagsForOutputDescription = Object.keys(descriptionsMap).sort();
  }

  // --- Step 4: Build the formatted description string ---
  for (const flagName of flagsForOutputDescription) {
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