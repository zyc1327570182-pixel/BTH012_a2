import { describe, it, expect } from 'vitest'
import { Location } from '../html/src/Location.js'
import { Player } from '../html/src/Player.js'

describe('Location', () => {
  it('moves the player, transfers the gem once and applies snow on each entry', () => {
    const gem = new Location(1, 1, 'gem')
    const snow = new Location(2, 1, 'snow_mountain')
    const player = new Player(null)
    for (const cell of [gem, snow, gem, snow]) cell.enter(player)
    expect(player.location).toBe(snow)
    expect(gem.items).toHaveLength(0)
    expect(player.inventory).toHaveLength(1)
    expect(player.steps).toBe(4)
    expect(player.snowCrossings).toBe(2)
  })
})
