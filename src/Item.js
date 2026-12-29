export class Item {
  constructor (name, description) {
    this.name = name
    this.description = description
  }

  static lantern () {
    return new Item('Lantern', 'A light for the lighthouse beacon.')
  }
}
