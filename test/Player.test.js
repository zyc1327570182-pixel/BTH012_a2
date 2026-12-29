import { describe, it, expect } from 'vitest'
import { Player } from '../html/src/Player.js'
import { Item } from '../html/src/Item.js'

describe('Player', () => {
  it('starts at port with an empty hold and stores collected objects', () => {
    const port = { x: 0, y: 5 }
    const player = new Player(port)
    expect(player.location).toBe(port)
    expect(player.inventory).toEqual([])
    const item = Item.lantern()
    player.collect(item)
    expect(player.inventory[0]).toBe(item)
  })

  it('never allows hull strength below zero', () => {
    const player = new Player(null)
    for (let i = 0; i < 5; i++) player.damage()
    expect(player.health).toBe(0)
  })
})
