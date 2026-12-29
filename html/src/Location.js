import { Item } from './Item.js'
import { Hazard } from './Hazard.js'

export class Location {
  constructor (x, y, symbol) {
    this.x = x
    this.y = y
    this.kind = { '#': 'rock', B: 'beacon', S: 'port' }[symbol] || 'water'
    this.items = symbol === 'L' ? [Item.lantern()] : []
    this.hazards = symbol === '~' ? [new Hazard()] : []
  }

  enter (player) {
    player.location = this
    const messages = []
    for (const hazard of this.hazards) messages.push(hazard.apply(player))
    for (const item of this.items) {
      player.collect(item)
      messages.push(item.name + ' aboard! ' + item.description)
    }
    this.items = []
    return messages.join(' ')
  }
}
