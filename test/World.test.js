import { describe, it, expect } from 'vitest'
import { World } from '../html/src/World.js'
import { Location } from '../html/src/Location.js'

describe('World', () => {
  it('builds 225 locations in row order with one compass and one gem', () => {
    const values = [0, 0, 0.99, 0.99, 0, 0.25, 0.5, 0.75]
    const world = new World(() => values.shift() ?? 0)
    const cells = [...world.locations()]
    expect(cells).toHaveLength(225)
    expect(cells.every(cell => cell instanceof Location)).toBe(true)
    expect(cells.filter(c => c.terrain === 'compass')).toEqual([world.start])
    expect(cells.flatMap(c => c.items)).toHaveLength(1)
    expect(cells[224]).toBe(world.end)
    expect(cells.slice(1, 5).map(c => c.terrain)).toEqual(['coral', 'desert_palm', 'oasis', 'snow_mountain'])
  })

  it('separates overlapping endpoints even with a constant random source', () => {
    for (const random of [0, 0.5, 0.9999]) {
      const world = new World(() => random)
      expect(world.start.x).toBe(world.end.x)
      expect(world.start.y).not.toBe(world.end.y)
    }
  })

  it('keeps visited cells bright and removes temporary light outside the new view', () => {
    const world = new World(() => 0.5)
    const from = world.start
    world.updateView(from, true)
    expect([...world.locations()].filter(cell => cell.halfVisible)).toHaveLength(8)
    world.updateView(from, false)
    world.updateView(world.mapData[7][8], true)
    expect(from.visible).toBe(true)
    expect(from.halfVisible).toBe(false)
    expect(world.mapData[7][6].halfVisible).toBe(false)
    expect(world.mapData[7][9].halfVisible).toBe(true)
  })

  it('clips the neighbourhood at all four corners', () => {
    for (const x of [0, 14]) {
      for (const y of [0, 14]) {
        const world = new World(() => 0)
        world.updateView(world.mapData[y][x], true)
        expect([...world.locations()].filter(cell => cell.halfVisible)).toHaveLength(3)
      }
    }
  })
})
