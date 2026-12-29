import { describe, it, expect } from 'vitest'
import { Game } from '../html/src/Game.js'

const safeRoute = 'URUUUDDRRDRUURRRUU'

function sail (route) {
  const game = new Game()
  game.start()
  for (const step of route) {
    game.move({ U: 'up', L: 'left', D: 'down', R: 'right' }[step])
  }
  return game
}

describe('Game', () => {
  it('waits for start and resets all voyage state on replay', () => {
    const game = new Game()
    game.move('up')
    expect(game.state).toBe('welcome')
    game.start()
    game.move('right')
    game.start()
    expect(game).toEqual(sail(''))
  })

  it('ignores unknown moves, chart edges and rocks without using a turn', () => {
    const game = sail('URUUU')
    game.move('up')
    game.move('jump')
    expect(game.turns).toBe(15)
    expect(sail('LD').turns).toBe(20)
  })

  it('picks up each lantern once and keeps an early beacon visit playable', () => {
    expect(sail('URUUUDU').player.inventory).toHaveLength(1)
    const game = sail('URUUURRDRRRRUU')
    expect(game.state).toBe('playing')
    expect(game.message).toMatch(/missing/)
  })

  it('wins at the beacon with three lanterns even on the last turn', () => {
    const game = sail('UD' + safeRoute)
    expect(game.turns).toBe(0)
    expect(game.state).toBe('won')
    expect(game.player.health).toBe(3)
    game.move('left')
    expect(game.player.location.kind).toBe('beacon')
  })

  it('ends the voyage on a wreck or when the twentieth move falls short', () => {
    const wreck = sail('RLRLRL')
    expect(wreck.state).toBe('lost')
    expect(wreck.turns).toBe(15)
    const dawn = sail('UD'.repeat(10))
    expect(dawn.state).toBe('lost')
    expect(dawn.player.health).toBe(3)
  })
})
