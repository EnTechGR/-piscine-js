export function compose() {
  document.addEventListener('keydown', (event) => {
    const body = document.body;

    if (event.key >= 'a' && event.key <= 'z') {
      const note = document.createElement('div');
      note.classList.add('note');
      note.textContent = event.key;
      note.style.backgroundColor = `hsl(${event.key.charCodeAt(0) * 10}, 70%, 50%)`;
      body.appendChild(note);
    } else if (event.key === 'Backspace') {
      const notes = document.querySelectorAll('.note');
      if (notes.length > 0) {
        body.removeChild(notes[notes.length - 1]);
      }
    } else if (event.key === 'Escape') {
      body.innerHTML = ''; // Clears all children
    }
  });
}