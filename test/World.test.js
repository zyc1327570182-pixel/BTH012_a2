import { describe, it, expect } from 'vitest'
import { World } from '../html/src/World.js'
import { Location } from '../html/src/Location.js'

describe('World', () => {
  it('generates a fresh eight by six chart with three lanterns and a beacon', () => {
    const world = new World()
    const cells = [...world.locations()]
    expect(cells).toHaveLength(48)
    expect(cells.every(cell => cell instanceof Location)).toBe(true)
    expect(cells.flatMap(cell => cell.items)).toHaveLength(3)
    expect(world.rows[0][7].kind).toBe('beacon')
    expect(world.rows[1][1]).not.toBe(new World().rows[1][1])
  })

  it('finds orthogonal neighbours and rejects rock, edge and unknown directions', () => {
    const world = new World()
    const start = world.start
    expect(world.neighbour(start, 'up')).toBe(world.rows[4][0])
    expect(world.neighbour(start, 'right').hazards).toHaveLength(1)
    expect(world.neighbour(start, 'left')).toBeNull()
    expect(world.neighbour(start, 'bad')).toBeNull()
    expect(world.neighbour(world.rows[1][1], 'up')).toBeNull()
  })
})
