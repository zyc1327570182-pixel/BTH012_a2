import { describe, it, expect } from 'vitest'
import { Player } from '../html/src/Player.js'
import { Item } from '../html/src/Item.js'

describe('Player', () => {
  it('starts at the compass and keeps the collected item by reference', () => {
    const start = { x: 3, y: 7 }
    const player = new Player(start)
    expect(player.location).toBe(start)
    expect(player.inventory).toEqual([])
    const item = Item.gem()
    player.collect(item)
    expect(player.inventory[0]).toBe(item)
  })

  it('adds snow crossings to the number of successful steps', () => {
    const player = new Player(null)
    player.steps = 7
    player.snowCrossings = 2
    expect(player.travelCost()).toBe(9)
  })
})
