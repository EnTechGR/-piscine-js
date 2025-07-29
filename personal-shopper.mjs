#!/usr/bin/env node
import { readFile, writeFile, unlink } from 'fs/promises'
import { existsSync } from 'fs'

const [, , file, cmd, elem, qtyArg] = process.argv
const qty = isNaN(Number(qtyArg)) ? null : Number(qtyArg)

async function readList() {
  if (!existsSync(file)) return {}
  const data = await readFile(file, 'utf-8')
  return data ? JSON.parse(data) : {}
}

async function saveList(list) {
  await writeFile(file, JSON.stringify(list, null, 2))
}

function printHelp() {
  console.log(`Commands:
- create: takes a filename as argument and create it (should have \`.json\` extension specified)
- delete: takes a filename as argument and delete it
- add: add a new element to the list in the file. Takes element name and optional quantity.
- rm: remove an element or decrease quantity. Takes element name and optional quantity.
- ls: print the list
- help: print this help`)
}

switch (cmd) {
  case 'create':
    await writeFile(file, '{}')
    break

  case 'delete':
    if (existsSync(file)) await unlink(file)
    break

  case 'add': {
    if (!elem) {
      console.error('No elem specified.')
      break
    }
    const list = await readList()
    let n = qty
    if (qty === null) n = 1
    if (n < 0) {
      // behave as rm
      const current = list[elem] || 0
      const newVal = current + n
      if (newVal <= 0) delete list[elem]
      else list[elem] = newVal
    } else {
      list[elem] = (list[elem] || 0) + n
    }
    await saveList(list)
    break
  }

  case 'rm': {
    if (!elem) {
        console.error('No elem specified.')
        break
    }
    const list = await readList()
        if (qtyArg === undefined) {
            // remove entire entry
            if (elem in list) delete list[elem]
        } else if (qty === null) {
            console.error('Unexpected request: nothing has been removed.')
        } else if (qty < 0) {
            // behave as add, create if missing
            list[elem] = (list[elem] || 0) + Math.abs(qty)
        } else {
            // qty >= 0
            if (!(elem in list)) break
            const newVal = list[elem] - qty
            if (newVal <= 0) delete list[elem]
            else list[elem] = newVal
        }
    await saveList(list)
    break
    }

  case 'ls':
  case undefined: {
    const list = await readList()
    const keys = Object.keys(list)
    if (keys.length === 0) {
      console.log('Empty list..')
    } else {
      keys.forEach(k => console.log(`- ${k} (${list[k]})`))
    }
    break
  }

  case 'help':
  default:
    printHelp()
    break
}
