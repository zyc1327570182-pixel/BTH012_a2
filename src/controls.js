const keys = {
  arrowup: 'up',
  w: 'up',
  arrowleft: 'left',
  a: 'left',
  arrowdown: 'down',
  s: 'down',
  arrowright: 'right',
  d: 'right',
  f: 'full'
}

export async function toggleFullscreen (doc) {
  try {
    if (doc.fullscreenElement) await doc.exitFullscreen()
    else await doc.documentElement.requestFullscreen()
    doc.getElementById('notice').textContent = ''
  } catch {
    doc.getElementById('notice').textContent = 'Fullscreen unavailable. You can still play here.'
  }
}

export function bindControls (win, doc, game, refresh) {
  const help = doc.getElementById('help')
  help.addEventListener('close', () => {
    if (game.state !== 'playing') doc.getElementById('start').focus()
  })
  const dispatch = action => {
    if (help.open) return
    if (action === 'help') return help.showModal()
    if (action === 'full') return toggleFullscreen(doc)
    if (action === 'start') game.start()
    else if (game.state === 'playing') game.move(action)
    else return
    refresh()
  }

  // A native button click works with touch, mouse and keyboard activation.
  doc.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => dispatch(button.dataset.action))
  })
  win.addEventListener('keydown', event => {
    if (help.open || event.ctrlKey || event.altKey || event.metaKey) return
    const key = event.key.toLowerCase()
    let action = Object.hasOwn(keys, key) ? keys[key] : null
    if (key === 'enter' && game.state !== 'playing' && event.target.tagName !== 'BUTTON') action = 'start'
    if (!action) return
    event.preventDefault()
    if (!event.repeat) dispatch(action)
  })
  doc.addEventListener('fullscreenchange', () => {
    doc.getElementById('full').setAttribute('aria-label', doc.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen')
  })
}
