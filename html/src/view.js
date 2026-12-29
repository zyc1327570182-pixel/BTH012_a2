// Lab 6 generated an image for each mapData entry. Reuse the same 225 images
// during a round so only the changed visibility classes need repainting.
function generateShowMap (doc, world) {
  const map = doc.getElementById('map')
  map.replaceChildren()
  for (const cell of world.locations()) {
    const img = doc.createElement('img')
    img.src = './assets/' + cell.terrain + '.png'
    img.draggable = false
    img.dataset.x = cell.x
    img.dataset.y = cell.y
    map.append(img)
  }
}

export function render (doc, game) {
  const byId = id => doc.getElementById(id)
  const welcome = game.state === 'welcome'
  byId('welcome').hidden = !welcome
  byId('board').hidden = welcome
  if (welcome) return

  const map = byId('map')
  if (game.player.steps === 0) generateShowMap(doc, game.world)
  const from = game.player.location
  let index = 0
  for (const cell of game.world.locations()) {
    const img = map.children[index++]
    const current = cell === from
    img.classList.toggle('visible', cell.visible)
    img.classList.toggle('half_visible', cell.halfVisible)
    img.classList.toggle('current', current)
    img.classList.toggle('near', Math.abs(cell.x - from.x) + Math.abs(cell.y - from.y) === 1)
    img.alt = cell.visible || cell.halfVisible ? cell.terrain.replace('_', ' ') : ''
  }

  byId('position').textContent = 'Row ' + (from.y + 1) + ', column ' + (from.x + 1) + ', ' + from.terrain.replace('_', ' ')
  if (game.state === 'won') {
    const player = game.player
    byId('result').textContent = player.steps + ' 步，翻越雪山 ' + player.snowCrossings + ' 次，行程消耗 ' + player.travelCost() + ' 点。'
    byId('finish').showModal()
  }
}
