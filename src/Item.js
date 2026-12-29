export class Item {
  constructor (name, description) {
    this.name = name
    this.description = description
  }

  static gem () {
    return new Item('Blue gem', 'The treasure hidden on the map.')
  }
}
