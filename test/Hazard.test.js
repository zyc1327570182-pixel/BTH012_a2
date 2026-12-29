import { describe, it, expect } from 'vitest'
import { Hazard } from '../html/src/Hazard.js'
import { Player } from '../html/src/Player.js'

describe('Hazard', () => {
  it('charges one extra point for snow without taking an extra step', () => {
    const player = new Player(null)
    new Hazard().apply(player)
    expect(player.snowCrossings).toBe(1)
    expect(player.steps).toBe(0)
  })
})
