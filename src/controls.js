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
    doc.getElementById('notice').textContent = '当前浏览器不支持全屏，仍可继续游戏。'
  }
}

export function bindControls (win, doc, game, refresh) {
  const dispatch = action => {
    if (action === 'full') return toggleFullscreen(doc)
    if (action === 'start') {
      doc.getElementById('finish').close()
      game.start()
    } else if (game.state === 'playing') game.movePlayer(action)
    else return
    refresh()
  }

  bindChart(doc.getElementById('map'), game, dispatch)
  doc.getElementById('finish').addEventListener('cancel', event => event.preventDefault())

  // A native button click works with touch, mouse and keyboard activation.
  doc.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => dispatch(button.dataset.action))
  })
  win.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return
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

// A tap moves one square. A swipe anywhere on the map works on small screens.
function bindChart (map, game, dispatch) {
  const tap = event => {
    if (game.state !== 'playing') return
    const from = game.player.location
    const dx = Number(event.target.dataset.x) - from.x
    const dy = Number(event.target.dataset.y) - from.y
    if (Math.abs(dx) + Math.abs(dy) !== 1) return
    if (dx) dispatch(dx > 0 ? 'right' : 'left')
    else dispatch(dy > 0 ? 'down' : 'up')
  }
  map.addEventListener('click', tap)

  let start = null
  map.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null
  })
  map.addEventListener('touchcancel', () => { start = null })
  map.addEventListener('touchend', event => {
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.clientX
    const dy = event.changedTouches[0].clientY - start.clientY
    start = null
    // Handle taps directly too, without waiting for a synthetic mouse click.
    event.preventDefault()
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return tap(event)
    if (Math.abs(dx) > Math.abs(dy)) dispatch(dx > 0 ? 'right' : 'left')
    else dispatch(dy > 0 ? 'down' : 'up')
  }, { passive: false })
}
