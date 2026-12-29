import { World } from './World.js'
import { Player } from './Player.js'

export class Game {
  constructor () {
    this.state = 'welcome'
  }

  start () {
    this.world = new World()
    this.player = new Player(this.world.start)
    this.state = 'playing'
    this.turns = 20
    this.message = 'Find all three lanterns before dawn.'
  }

  move (direction) {
    if (this.state !== 'playing') return
    const next = this.world.neighbour(this.player.location, direction)
    if (!next) {
      this.message = 'Blocked passage. Try another heading.'
      return
    }
    this.turns--
    this.message = next.enter(this.player) || 'Clear water. Hold your course.'
    this.checkOutcome()
  }

  checkOutcome () {
    const atBeacon = this.player.location.kind === 'beacon'
    const missing = 3 - this.player.inventory.length
    // Docking on the last move still counts, provided the boat is afloat.
    if (this.player.health === 0) {
      this.state = 'lost'
      this.message = 'The last whirlpool broke the hull.'
    } else if (atBeacon && missing === 0) {
      this.state = 'won'
      this.message = 'All three lights are burning. The fleet can come home.'
    } else if (this.turns === 0) {
      this.state = 'lost'
      this.message = 'Dawn arrived before the beacon was lit.'
    } else if (atBeacon) {
      this.message = 'Still missing ' + missing + (missing === 1 ? ' lantern.' : ' lanterns.')
    } else if (missing === 0 && !this.player.location.hazards.length) {
      this.message = 'All three aboard! Sail to the lighthouse.'
    }
  }
}
