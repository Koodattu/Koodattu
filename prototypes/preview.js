const choices = document.querySelectorAll('input[name="concept"]')
const theme = document.querySelector('#theme')
const replay = document.querySelector('#replay')

document.querySelector('#github source').media = 'all'

const chapters = document.querySelectorAll('.interests > details')
const progress = document.getElementById('progress')
const notebook = document.getElementById('notebook')

for (const chapter of chapters) {
  chapter.addEventListener('toggle', () => {
    if (!chapter.open || chapter.classList.contains('explored')) return

    chapter.classList.add('explored')
    const count = document.querySelectorAll('.interests > .explored').length
    progress.querySelector('b').textContent = `${count} of ${chapters.length} explored`
    if (count === chapters.length) {
      progress.hidden = true
      notebook.hidden = false
    }
  })
}

function showConcept() {
  for (const choice of choices) {
    document.getElementById(choice.value).hidden = !choice.checked
  }
  replay.hidden = document.getElementById('workbench').hidden && document.getElementById('machine').hidden
}

for (const choice of choices) choice.addEventListener('change', showConcept)
window.addEventListener('pageshow', showConcept)

theme.addEventListener('click', () => {
  const page = document.documentElement
  const light = page.dataset.theme === 'dark'
  page.dataset.theme = light ? 'light' : 'dark'
  // GitHub switches <picture> sources using the selected site theme.
  document.querySelector('#github source').media = light ? 'not all' : 'all'
  theme.querySelector('use').setAttribute('href', light ? '#moon' : '#sun')
  theme.title = light ? 'Switch to dark mode' : 'Switch to light mode'
  theme.setAttribute('aria-label', theme.title)
})

replay.addEventListener('click', () => {
  for (const animation of document.getElementById('readme').getAnimations({ subtree: true })) {
    animation.currentTime = 0
    animation.play()
  }
})
