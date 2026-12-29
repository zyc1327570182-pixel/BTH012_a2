export class Player {
  constructor (start) {
    this.location = start
    this.health = 3
    this.inventory = []
  }

  collect (item) {
    this.inventory.push(item)
  }

  damage () {
    this.health = Math.max(0, this.health - 1)
  }
}
