import { describe, it, expect } from 'vitest'
import { Hazard } from '../html/src/Hazard.js'
import { Player } from '../html/src/Player.js'

describe('Hazard', () => {
  it('damages the hull by one point and reports the cause', () => {
    const player = new Player(null)
    const hazard = new Hazard()
    expect(hazard.apply(player)).toMatch(/Whirlpool/)
    expect(player.health).toBe(2)
  })
})
