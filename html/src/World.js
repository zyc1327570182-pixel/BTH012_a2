import { Location } from './Location.js'

const chart = [
  '.#..~..B',
  '.L..#~..',
  '..#...L.',
  '~....#~.',
  '..#L..~.',
  'S~...#..'
]

export class World {
  constructor () {
    this.rows = this.generate()
    this.start = this.rows[5][0]
  }

  generate () {
    return chart.map((row, y) => [...row].map((symbol, x) => new Location(x, y, symbol)))
  }

  * locations () {
    for (const row of this.rows) yield * row
  }

  neighbour (from, direction) {
    const steps = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
    if (!Object.hasOwn(steps, direction)) return null
    const [dx, dy] = steps[direction]
    const next = this.rows[from.y + dy]?.[from.x + dx]
    return next && next.kind !== 'rock' ? next : null
  }
}
