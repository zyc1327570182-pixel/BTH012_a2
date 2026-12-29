import { Item } from './Item.js'
import { Hazard } from './Hazard.js'

export class Location {
  constructor (x, y, terrain) {
    this.x = x
    this.y = y
    this.terrain = terrain
    this.visible = false
    this.halfVisible = false
    this.items = terrain === 'gem' ? [Item.gem()] : []
    this.hazards = terrain === 'snow_mountain' ? [new Hazard()] : []
  }

  enter (player) {
    player.location = this
    player.steps++
    for (const hazard of this.hazards) hazard.apply(player)
    for (const item of this.items) player.collect(item)
    this.items = []
  }
}
