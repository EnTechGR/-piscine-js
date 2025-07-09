/**
 * Converts a DNA strand into its complementary RNA strand.
 *
 * Rules:
 * G -> C
 * C -> G
 * T -> A
 * A -> U
 *
 * @param {string} dnaStrand The DNA strand (e.g., "ATCG"). Must be uppercase and without spaces.
 * @returns {string} The complementary RNA strand.
 * @throws {Error} If the input DNA strand contains invalid characters.
 */
function RNA(dnaStrand) {
  // Convert the input to uppercase to ensure consistency, though the prompt specifies it will be uppercase.
  const upperDnaStrand = dnaStrand.toUpperCase();
  let rnaStrand = '';

  // Iterate over each character in the DNA strand
  for (let i = 0; i < upperDnaStrand.length; i++) {
    const nucleotide = upperDnaStrand[i];
    switch (nucleotide) {
      case 'G':
        rnaStrand += 'C'; // Guanine (DNA) complements Cytosine (RNA)
        break;
      case 'C':
        rnaStrand += 'G'; // Cytosine (DNA) complements Guanine (RNA)
        break;
      case 'T':
        rnaStrand += 'A'; // Thymine (DNA) complements Adenine (RNA)
        break;
      case 'A':
        rnaStrand += 'U'; // Adenine (DNA) complements Uracil (RNA) in RNA
        break;
      default:
        // If an invalid character is found, throw an error
        throw new Error(`Invalid character "${nucleotide}" found in DNA strand. Only A, T, C, G are allowed.`);
    }
  }
  return rnaStrand;
}

/**
 * Converts an RNA strand into its complementary DNA strand.
 *
 * Rules:
 * C -> G
 * G -> C
 * A -> T
 * U -> A
 *
 * @param {string} rnaStrand The RNA strand (e.g., "AUCG"). Must be uppercase and without spaces.
 * @returns {string} The complementary DNA strand.
 * @throws {Error} If the input RNA strand contains invalid characters.
 */
function DNA(rnaStrand) {
  // Convert the input to uppercase to ensure consistency, though the prompt specifies it will be uppercase.
  const upperRnaStrand = rnaStrand.toUpperCase();
  let dnaStrand = '';

  // Iterate over each character in the RNA strand
  for (let i = 0; i < upperRnaStrand.length; i++) {
    const nucleotide = upperRnaStrand[i];
    switch (nucleotide) {
      case 'C':
        dnaStrand += 'G'; // Cytosine (RNA) complements Guanine (DNA)
        break;
      case 'G':
        dnaStrand += 'C'; // Guanine (RNA) complements Cytosine (DNA)
        break;
      case 'A':
        dnaStrand += 'T'; // Adenine (RNA) complements Thymine (DNA)
        break;
      case 'U':
        dnaStrand += 'A'; // Uracil (RNA) complements Adenine (DNA)
        break;
      default:
        // If an invalid character is found, throw an error
        throw new Error(`Invalid character "${nucleotide}" found in RNA strand. Only A, U, C, G are allowed.`);
    }
  }
  return dnaStrand;
}

// --- Example Usage (for demonstration) ---
// console.log("--- DNA to RNA ---");
// try {
//   const dna1 = "ATGC";
//   console.log(`DNA: ${dna1} -> RNA: ${RNA(dna1)}`); // Expected: UACG

//   const dna2 = "GGTAAC";
//   console.log(`DNA: ${dna2} -> RNA: ${RNA(dna2)}`); // Expected: CCAUUG

//   // Example with invalid DNA character (will throw error)
//   // const dnaInvalid = "ATGX";
//   // console.log(`DNA: ${dnaInvalid} -> RNA: ${RNA(dnaInvalid)}`);
// } catch (error) {
//   console.error(error.message);
// }


// console.log("\n--- RNA to DNA ---");
// try {
//   const rna1 = "UACG";
//   console.log(`RNA: ${rna1} -> DNA: ${DNA(rna1)}`); // Expected: ATGC

//   const rna2 = "CCAUUG";
//   console.log(`RNA: ${rna2} -> DNA: ${DNA(rna2)}`); // Expected: GGTAAC

//   // Example with invalid RNA character (will throw error)
//   // const rnaInvalid = "AUCZ";
//   // console.log(`RNA: ${rnaInvalid} -> DNA: ${DNA(rnaInvalid)}`);
// } catch (error) {
//   console.error(error.message);
// }
