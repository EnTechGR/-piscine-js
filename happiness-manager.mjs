import fs from 'fs/promises';
import path from 'path';

function roundUpDiv(num, div) {
  return Math.ceil(num / div);
}

async function main() {
  const [guestDir, shoppingListFile] = process.argv.slice(2);

  if (!guestDir || !shoppingListFile) {
    console.error('Usage: node happiness-manager.mjs <guestDirectory> <shoppingListFile.json>');
    process.exit(1);
  }

  // Read guest files
  let guestFiles;
  try {
    guestFiles = await fs.readdir(guestDir);
  } catch (e) {
    console.error('Error reading guest directory:', e.message);
    process.exit(1);
  }

  // Read guest data and filter VIPs
  const guests = [];
  for (const file of guestFiles) {
    if (!file.endsWith('.json')) continue;

    try {
      const content = await fs.readFile(path.join(guestDir, file), 'utf8');
      const guest = JSON.parse(content);

      // Consider only guests answering 'yes' (case insensitive)
      if (typeof guest.answer === 'string' && guest.answer.trim().toLowerCase() === 'yes') {
        guests.push(guest);
      }
    } catch {
      // skip malformed or unreadable files silently
    }
  }

  if (guests.length === 0) {
    console.log('No one is coming.');
    process.exit(0);
  }

  // Aggregate counts
  // Drinks:
  // iced-tea-bottles: 1 pack / 6 VIPs
  // sparkling-water-bottles, water-bottles, soft-bottles: 1 bottle / 4 VIPs each

  // Food:
  // eggplants, mushrooms, hummus, courgettes: 1 each / 3 VIPs in veggies+vegans categories
  // burgers: 1 per carnivore VIP
  // sardines: 1 per fish lover VIP
  // kebabs: 1 per omnivore VIP

  // Bonus: potatoes 1 per person (all categories)

  // Count preferences
  let icedTeaCount = 0;
  let sparklingWaterCount = 0;
  let waterCount = 0;
  let softCount = 0;

  let veggiesCount = 0; // sum of veggies + vegans
  let carnivoresCount = 0;
  let fishLoversCount = 0;
  let omnivoresCount = 0;

  for (const g of guests) {
    const drinks = g.drink || [];
    const food = g.food || [];

    // drinks may be string or array
    const drinkList = Array.isArray(drinks) ? drinks : (typeof drinks === 'string' ? [drinks] : []);

    for (const d of drinkList) {
      switch (d.toLowerCase()) {
        case 'iced tea':
        case 'iced-tea':
          icedTeaCount++;
          break;
        case 'sparkling water':
        case 'sparkling-water':
          sparklingWaterCount++;
          break;
        case 'water':
          waterCount++;
          break;
        case 'softs':
        case 'soft drink':
        case 'soft':
          softCount++;
          break;
        default:
          // ignore unknown drinks
      }
    }

    // food may be string or array
    const foodList = Array.isArray(food) ? food : (typeof food === 'string' ? [food] : []);

    for (const f of foodList) {
        switch (f.toLowerCase()) {
            case 'veggies':
            case 'vegan':
            case 'vegetarian':
            case 'vegetables':
            veggiesCount++;
            break;
            case 'carnivore':
            carnivoresCount++;
            break;
            case 'fish lover':
            case 'fish':
            fishLoversCount++;
            break;
            case 'omnivore':
            case 'everything':   // <-- added here
            omnivoresCount++;
            break;
            default:
            // ignore unknown food
        }
    }
  }

  // Calculate bottles and items quantities according to rules
  const shoppingList = {};

  // Drinks:
  if (icedTeaCount > 0) {
    shoppingList['iced-tea-bottles'] = roundUpDiv(icedTeaCount, 6);
  }
  if (sparklingWaterCount > 0) {
    shoppingList['sparkling-water-bottles'] = roundUpDiv(sparklingWaterCount, 4);
  }
  if (waterCount > 0) {
    shoppingList['water-bottles'] = roundUpDiv(waterCount, 4);
  }
  if (softCount > 0) {
    shoppingList['soft-bottles'] = roundUpDiv(softCount, 4);
  }

  // Food:
  const veggiesTotal = veggiesCount;
  if (veggiesTotal > 0) {
    const factor = roundUpDiv(veggiesTotal, 3);
    shoppingList['eggplants'] = factor;
    shoppingList['courgettes'] = factor;
    shoppingList['hummus'] = factor;
    shoppingList['mushrooms'] = veggiesTotal;  // mushrooms = number of VIPs directly
    }
  if (carnivoresCount > 0) {
    shoppingList['burgers'] = carnivoresCount;
  }
  if (fishLoversCount > 0) {
    shoppingList['sardines'] = fishLoversCount;
  }
  if (omnivoresCount > 0) {
    shoppingList['kebabs'] = omnivoresCount;
  }

  // Bonus: 1 potato per person (VIP)
  shoppingList['potatoes'] = guests.length;

  // Read existing shopping list file if exists
  let existing = {};
  try {
    const existingRaw = await fs.readFile(shoppingListFile, 'utf8');
    existing = JSON.parse(existingRaw);
  } catch {
    // File does not exist or invalid, will create new
  }

  // Merge new data, replacing existing keys with new values
  const merged = {...existing, ...shoppingList};

  // Write updated JSON to file
  await fs.writeFile(shoppingListFile, JSON.stringify(merged, null, 2), 'utf8');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
