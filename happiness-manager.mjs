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

  // Counters
  let icedTeaCount = 0;
  let sparklingWaterCount = 0;
  let waterCount = 0;
  let softCount = 0;

  let veggiesCount = 0;
  let carnivoresCount = 0;
  let fishLoversCount = 0;
  let omnivoresCount = 0;

  for (const g of guests) {
    const drinks = g.drink || [];
    const food = g.food || [];

    const drinkList = Array.isArray(drinks) ? drinks : (typeof drinks === 'string' ? [drinks] : []);
    const foodList = Array.isArray(food) ? food : (typeof food === 'string' ? [food] : []);

    // Count drinks normally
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

    // Flags to avoid counting a guest multiple times per food category
    let countedVeggie = false;
    let countedCarnivore = false;
    let countedFishLover = false;
    let countedOmnivore = false;

    for (const f of foodList) {
        switch (f.toLowerCase()) {
            case 'veggies':
            case 'veggie':         // ✅ Added to handle "veggie"
            case 'vegan':
            case 'vegetarian':
            case 'vegetables':
            if (!countedVeggie) {
                veggiesCount++;
                countedVeggie = true;
            }
            break;
            case 'carnivore':
            if (!countedCarnivore) {
                carnivoresCount++;
                countedCarnivore = true;
            }
            break;
            case 'fish lover':
            case 'fish':
            if (!countedFishLover) {
                fishLoversCount++;
                countedFishLover = true;
            }
            break;
            case 'omnivore':
            case 'everything':
            if (!countedOmnivore) {
                omnivoresCount++;
                countedOmnivore = true;
            }
            break;
            default:
            // ignore unknown food
        }
    }

  }

  // Build shopping list
  const shoppingList = {};

  // Drinks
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

  // Food
  if (veggiesCount > 0) {
    const factor = roundUpDiv(veggiesCount, 3);
    shoppingList['eggplants'] = factor;
    shoppingList['courgettes'] = factor;
    shoppingList['hummus'] = factor;
    shoppingList['mushrooms'] = veggiesCount; // directly number of veggie VIPs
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

  // Potatoes for all VIPs
  shoppingList['potatoes'] = guests.length;

  // Merge with existing file
  let existing = {};
  try {
    const existingRaw = await fs.readFile(shoppingListFile, 'utf8');
    existing = JSON.parse(existingRaw);
  } catch {
    // ignore if not exists or invalid
  }

  const merged = { ...existing, ...shoppingList };
  await fs.writeFile(shoppingListFile, JSON.stringify(merged, null, 2), 'utf8');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
