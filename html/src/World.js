import { Location } from './Location.js'

const terrains = ['coral', 'desert_palm', 'oasis', 'snow_mountain']
export const size = 15

// From lab 6: mapData[y][x] is row y, column x. Keep the two special tiles distinct.
export class World {
  constructor (random = Math.random) {
    const { startX, startY, endX, endY } = this.generateStartAndEnd(random)
    this.mapData = []
    for (let y = 0; y < size; y++) {
      this.mapData[y] = []
      for (let x = 0; x < size; x++) {
        let terrain
        if (x === startX && y === startY) terrain = 'compass'
        else if (x === endX && y === endY) terrain = 'gem'
        else terrain = terrains[Math.floor(random() * terrains.length)]
        this.mapData[y][x] = new Location(x, y, terrain)
      }
    }
    this.start = this.mapData[startY][startX]
    this.end = this.mapData[endY][endX]
  }

  generateStartAndEnd (random) {
    const coordinate = () => Math.floor(random() * size)
    const startX = coordinate()
    const startY = coordinate()
    const endX = coordinate()
    let endY = coordinate()
    if (endX === startX && endY === startY) {
      // Pick one of the 14 other rows without an unbounded retry loop.
      endY = (startY + 1 + Math.floor(random() * (size - 1))) % size
    }
    return { startX, startY, endX, endY }
  }

  * locations () {
    for (const row of this.mapData) yield * row
  }

  // The original 3 by 3 field of view, clipped at the four map edges.
  updateView (position, show) {
    for (let y = position.y - 1; y <= position.y + 1; y++) {
      for (let x = position.x - 1; x <= position.x + 1; x++) {
        if (x < 0 || x >= size || y < 0 || y >= size) continue
        const cell = this.mapData[y][x]
        if (cell === position) cell.visible = true
        cell.halfVisible = show && !cell.visible
      }
    }
  }
}
