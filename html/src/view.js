function drawMap (doc, game) {
  const map = doc.getElementById('map')
  map.replaceChildren()
  for (const cell of game.world.locations()) {
    const tile = doc.createElement('div')
    const here = game.player.location === cell
    let icon = cell.kind
    if (cell.items.length) icon = 'lantern'
    if (cell.hazards.length) icon = 'storm'
    const label = icon === 'storm' ? 'whirlpool' : icon
    tile.className = 'tile ' + icon + (here ? ' here' : '')
    tile.setAttribute('role', 'img')
    tile.setAttribute('aria-label', (here ? 'Boat on ' : '') + label + ', column ' + (cell.x + 1) + ', row ' + (cell.y + 1))
    map.append(tile)
  }
}

export function render (doc, game) {
  const byId = id => doc.getElementById(id)
  const playing = game.state === 'playing'
  byId('intro').hidden = playing
  byId('voyage').hidden = !playing
  byId('restart').hidden = !playing
  doc.body.classList.toggle('sailing', playing)
  if (playing) {
    drawMap(doc, game)
    byId('health').textContent = '♥'.repeat(game.player.health) + '♡'.repeat(3 - game.player.health)
    byId('lights').textContent = game.player.inventory.length + ' / 3'
    byId('turns').textContent = game.turns
    byId('log').textContent = game.message
  } else if (game.state !== 'welcome') {
    byId('title').textContent = game.state === 'won' ? 'Beacon lit' : 'Lost at sea'
    byId('story').textContent = game.message + ' You gathered ' + game.player.inventory.length + ' of 3 lanterns in ' + (20 - game.turns) + ' moves.'
    byId('start').textContent = 'Sail again'
    byId('start').focus()
  }
}
