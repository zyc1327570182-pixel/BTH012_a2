import { World, size } from './World.js'
import { Player } from './Player.js'

export class Game {
  constructor () {
    this.state = 'welcome'
  }

  start (random = Math.random) {
    this.world = new World(random)
    this.player = new Player(this.world.start)
    this.world.updateView(this.player.location, true)
    this.state = 'playing'
  }

  // Lab 6 movePlayer receives a direction here so touch and keys use the same rules.
  movePlayer (direction) {
    if (this.state !== 'playing') return
    let { x, y } = this.player.location
    switch (direction) {
      case 'up': y--; break
      case 'down': y++; break
      case 'left': x--; break
      case 'right': x++; break
      default: return
    }
    if (x < 0 || x >= size || y < 0 || y >= size) return
    this.world.updateView(this.player.location, false)
    this.world.mapData[y][x].enter(this.player)
    this.world.updateView(this.player.location, true)
    if (this.isOver()) this.state = 'won'
  }

  isOver () {
    return this.player.location === this.world.end
  }
}
