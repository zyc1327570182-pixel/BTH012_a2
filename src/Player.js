export class Player {
  constructor (start) {
    this.location = start
    this.inventory = []
    this.steps = 0
    this.snowCrossings = 0
  }

  collect (item) {
    this.inventory.push(item)
  }

  travelCost () {
    return this.steps + this.snowCrossings
  }
}
