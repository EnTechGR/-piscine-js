#!/usr/bin/env node
import { readFile, writeFile, unlink } from 'fs/promises'
import { existsSync } from 'fs'

// ---- CLI Arguments ----
const [,, fileName, command, elem, qtyArg] = process.argv

const quantity = qtyArg !== undefined && !isNaN(Number(qtyArg)) ? Number(qtyArg) : undefined

// ---- Helper Functions ----
const helpText = `
Commands:
- create: takes a filename as argument and create it (should have .json extension specified)
- delete: takes a filename as argument and delete it
- add <element> [quantity]: add a new element or increase existing quantity (default 1). Negative quantity removes.
- rm <element> [quantity]: remove element or decrease quantity. Negative quantity behaves like add.
- ls: print the list in "- item (qty)" format. If empty, prints "Empty list.."
- help: print this help.
`

async function loadList() {
  if (!existsSync(fileName)) return {}
  try {
    const content = await readFile(fileName, 'utf8')
    return JSON.parse(content || '{}')
  } catch {
    return {}
  }
}

async function saveList(list) {
  await writeFile(fileName, JSON.stringify(list, null, 2))
}

function printList(list) {
  const keys = Object.keys(list)
  if (keys.length === 0) {
    console.log('Empty list..')
    return
  }
  keys.forEach(k => console.log(`- ${k} (${list[k]})`))
}

// ---- Command Handling ----
async function main() {
  if (!fileName) {
    console.log(helpText)
    return
  }

  switch (command) {
    case 'create':
      await saveList({})
      break

    case 'delete':
      if (existsSync(fileName)) await unlink(fileName)
      break

    case 'add': {
      if (!elem) {
        console.log('No elem specified..')
        return
      }
      const list = await loadList()
      const qty = (quantity === undefined ? 1 : quantity)

      if (qty < 0) {
        // behave like rm
        if (!(elem in list)) return saveList(list)
        const newQty = (list[elem] || 0) + qty
        if (newQty <= 0) delete list[elem]
        else list[elem] = newQty
        await saveList(list)
        return
      }

      list[elem] = (list[elem] || 0) + qty
      await saveList(list)
      break
    }

    case 'rm': {
      if (!elem) {
        console.log('No elem specified..')
        return
      }
      const list = await loadList()

      // If element does not exist, do nothing
      if (!(elem in list)) {
        await saveList(list)
        return
      }

      if (quantity === undefined) {
        delete list[elem]
        await saveList(list)
        return
      }

      if (isNaN(Number(qtyArg))) {
        console.log('Unexpected request: nothing has been removed.')
        return
      }

      const qty = Number(qtyArg)
      if (qty < 0) {
        // behave like add
        list[elem] = (list[elem] || 0) + Math.abs(qty)
        await saveList(list)
        return
      }

      const newQty = (list[elem] || 0) - qty
      if (newQty <= 0) delete list[elem]
      else list[elem] = newQty
      await saveList(list)
      break
    }

    case 'ls':
    case undefined: {
      const list = await loadList()
      printList(list)
      break
    }

    case 'help':
    default:
      console.log(helpText)
      break
  }
}

main()
