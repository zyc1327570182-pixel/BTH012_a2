import { describe, it, expect } from 'vitest'
import { Location } from '../html/src/Location.js'
import { Player } from '../html/src/Player.js'

describe('Location', () => {
  it('transfers loot only once but applies a whirlpool on every entry', () => {
    const light = new Location(1, 1, 'L')
    const storm = new Location(2, 1, '~')
    const player = new Player(light)
    light.enter(player)
    light.enter(player)
    expect(light.items).toHaveLength(0)
    expect(player.inventory).toHaveLength(1)
    storm.enter(player)
    storm.enter(player)
    expect(player.health).toBe(1)
    expect(storm.hazards).toHaveLength(1)
  })
})
