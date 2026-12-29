import { describe, it, expect } from 'vitest'
import { Game } from '../html/src/Game.js'

// Set the compass at (0, 0), the gem at (2, 0) and all other cells to coral.
function round () {
  const coords = [0, 0, 2 / 15, 0]
  const game = new Game()
  game.start(() => coords.shift() ?? 0)
  return game
}

describe('Game', () => {
  it('waits for start and lights the compass and its neighbours', () => {
    const game = new Game()
    game.movePlayer('right')
    expect(game.state).toBe('welcome')
    const active = round()
    expect(active.player.location).toBe(active.world.start)
    expect(active.world.start.visible).toBe(true)
    expect(active.world.mapData[1][1].halfVisible).toBe(true)
  })

  it('ignores unknown directions and moves beyond the edge', () => {
    const game = round()
    for (const key of ['up', 'left', 'jump']) game.movePlayer(key)
    expect(game.player.steps).toBe(0)
    expect(game.player.location).toBe(game.world.start)
  })

  it('wins only on the gem and freezes movement after collection', () => {
    const game = round()
    game.movePlayer('right')
    expect(game.world.end.halfVisible).toBe(true)
    expect(game.isOver()).toBe(false)
    game.movePlayer('right')
    expect(game.isOver()).toBe(true)
    expect(game.state).toBe('won')
    expect(game.player.inventory[0].name).toBe('Blue gem')
    game.movePlayer('down')
    expect(game.player.steps).toBe(2)
    expect(game.player.location).toBe(game.world.end)
  })

  it('restores a fresh world, empty inventory and zero travel cost on replay', () => {
    const game = round()
    const old = game.world
    game.movePlayer('right')
    game.movePlayer('right')
    game.start(() => 0.5)
    expect(game.state).toBe('playing')
    expect(game.world).not.toBe(old)
    expect(game.player.inventory).toEqual([])
    expect(game.player.travelCost()).toBe(0)
  })
})
