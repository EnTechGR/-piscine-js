import { gossips } from './gossip-grid.data.js'

export function grid() {
  const body = document.body
  
  // Create ranges container
  const rangesDiv = document.createElement('div')
  rangesDiv.className = 'ranges'
  
  // Create width range
  const widthRange = createRange('width', 'Width', 200, 800, 250)
  rangesDiv.appendChild(widthRange)
  
  // Create fontSize range  
  const fontSizeRange = createRange('fontSize', 'Font Size', 20, 40, 20)
  rangesDiv.appendChild(fontSizeRange)
  
  // Create background range
  const backgroundRange = createRange('background', 'Background', 20, 75, 50)
  rangesDiv.appendChild(backgroundRange)
  
  body.appendChild(rangesDiv)
  
  // Create form gossip card
  const formCard = document.createElement('div')
  formCard.className = 'gossip'
  
  const form = document.createElement('form')
  const textarea = document.createElement('textarea')
  textarea.placeholder = 'Share your gossip...'
  
  const button = document.createElement('button')
  button.type = 'submit'
  button.textContent = 'Share gossip!'
  
  form.appendChild(textarea)
  form.appendChild(button)
  formCard.appendChild(form)
  
  body.appendChild(formCard)
  
  // Create gossip cards
  gossips.forEach(gossip => {
    const card = document.createElement('div')
    card.className = 'gossip'
    card.textContent = gossip
    body.appendChild(card)
  })
  
  // Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const newGossip = textarea.value.trim()
    if (newGossip) {
      const newCard = document.createElement('div')
      newCard.className = 'gossip'
      newCard.textContent = newGossip
      
      // Insert as the first gossip card (after the form card)
      const firstGossipCard = document.querySelector('.gossip:not(:first-child)')
      if (firstGossipCard) {
        body.insertBefore(newCard, firstGossipCard)
      } else {
        body.appendChild(newCard)
      }
      
      // Apply current styles to new card
      updateStyles()
      
      // Clear form
      textarea.value = ''
    }
  })
  
  // Add event listeners to ranges
  document.getElementById('width').addEventListener('input', updateStyles)
  document.getElementById('fontSize').addEventListener('input', updateStyles)
  document.getElementById('background').addEventListener('input', updateStyles)
  
  // Initial style update
  updateStyles()
  
  function createRange(id, label, min, max, defaultValue) {
    const rangeDiv = document.createElement('div')
    rangeDiv.className = 'range'
    
    const labelEl = document.createElement('label')
    labelEl.textContent = label
    labelEl.htmlFor = id
    
    const input = document.createElement('input')
    input.type = 'range'
    input.id = id
    input.min = min
    input.max = max
    input.value = defaultValue
    
    const span = document.createElement('span')
    span.textContent = defaultValue
    
    // Update span when input changes
    input.addEventListener('input', () => {
      span.textContent = input.value
    })
    
    rangeDiv.appendChild(labelEl)
    rangeDiv.appendChild(input)
    rangeDiv.appendChild(span)
    
    return rangeDiv
  }
  
  function updateStyles() {
    const width = document.getElementById('width').value
    const fontSize = document.getElementById('fontSize').value
    const background = document.getElementById('background').value
    
    const gossipCards = document.querySelectorAll('.gossip')
    
    gossipCards.forEach(card => {
      card.style.width = `${width}px`
      card.style.fontSize = `${fontSize}px`
      card.style.background = `hsl(280, 50%, ${background}%)`
    })
  }
}