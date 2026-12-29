export class Hazard {
  constructor () {
    this.name = 'Whirlpool'
    this.description = 'The current tears a plank from the hull.'
  }

  apply (player) {
    player.damage()
    return this.name + '! ' + this.description
  }
}
