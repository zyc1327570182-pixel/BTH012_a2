export class Hazard {
  constructor () {
    this.name = 'Snow mountain'
    this.description = 'Each crossing costs one extra travel point.'
  }

  apply (player) {
    // Snow changes the final travel cost but never blocks the original search.
    player.snowCrossings++
  }
}
