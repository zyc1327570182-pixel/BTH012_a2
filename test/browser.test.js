import { describe, it, expect, vi, afterEach } from 'vitest'
import { Game } from '../html/src/Game.js'
import { bindControls, toggleFullscreen } from '../html/src/controls.js'
import { render } from '../html/src/view.js'

function element () {
  const handlers = {}
  return {
    handlers,
    addEventListener (type, handle) { handlers[type] = handle },
    setAttribute: vi.fn(),
    classList: { toggle: vi.fn() },
    focus: vi.fn(),
    showModal: vi.fn(),
    replaceChildren: vi.fn(),
    append: vi.fn()
  }
}

function browser () {
  const nodes = {}
  const get = id => (nodes[id] ??= element())
  const up = { ...element(), dataset: { action: 'up' } }
  const win = element()
  const doc = {
    ...element(),
    body: element(),
    documentElement: { requestFullscreen: vi.fn() },
    exitFullscreen: vi.fn(),
    getElementById: get,
    createElement: element,
    querySelectorAll: () => [up]
  }
  return { doc, win, get, up }
}

afterEach(() => vi.unstubAllGlobals())

describe('Browser controls', () => {
  it('routes Enter, WASD, arrows and touch button clicks to the game', () => {
    const { doc, win, get, up } = browser()
    const game = new Game()
    const refresh = vi.fn()
    bindControls(win, doc, game, refresh)
    const key = (key, repeat = false) => win.handlers.keydown({ key, repeat, target: {}, preventDefault: vi.fn() })
    key('Enter')
    key('W')
    key('ArrowRight')
    up.handlers.click()
    expect(game.player.location).toBe(game.world.rows[3][1])
    key('x')
    key('w', true)
    get('help').open = true
    key('s')
    up.handlers.click()
    expect(refresh).toHaveBeenCalledTimes(4)
  })

  it('enters and exits fullscreen and handles a denied request', async () => {
    const { doc, win, get } = browser()
    bindControls(win, doc, new Game(), vi.fn())
    await toggleFullscreen(doc)
    expect(doc.documentElement.requestFullscreen).toHaveBeenCalledOnce()
    doc.fullscreenElement = doc.documentElement
    doc.handlers.fullscreenchange()
    expect(get('full').setAttribute).toHaveBeenCalledWith('aria-label', 'Exit fullscreen')
    await toggleFullscreen(doc)
    expect(doc.exitFullscreen).toHaveBeenCalledOnce()
    doc.fullscreenElement = null
    doc.documentElement.requestFullscreen.mockRejectedValue(new Error('Denied'))
    await toggleFullscreen(doc)
    expect(get('notice').textContent).toContain('unavailable')
  })

  it('boots with mock window and document and restores focus after help', async () => {
    const { doc, win, get } = browser()
    vi.stubGlobal('document', doc)
    vi.stubGlobal('window', win)
    await import('../html/src/main.js')
    expect(get('voyage').hidden).toBe(true)
    get('help').handlers.close()
    expect(get('start').focus).toHaveBeenCalledOnce()
    win.handlers.keydown({ key: 'Enter', target: {}, preventDefault: vi.fn() })
    expect(get('voyage').hidden).toBe(false)
  })
})

describe('View', () => {
  it('renders all cells, the hull, the lantern count and the end screen', () => {
    const { doc, get } = browser()
    const game = new Game()
    game.start()
    render(doc, game)
    const cells = get('map').append.mock.calls.map(([tile]) => tile.className)
    expect(cells).toHaveLength(48)
    expect(cells.filter(s => s.includes('here'))).toHaveLength(1)
    expect(cells.filter(s => s.includes('lantern'))).toHaveLength(3)
    expect(get('lights').textContent).toBe('0 / 3')
    expect(get('health').textContent).toBe('♥♥♥')
    for (const direction of ['right', 'left', 'right', 'left', 'right']) game.move(direction)
    render(doc, game)
    expect(get('title').textContent).toBe('Lost at sea')
    expect(get('voyage').hidden).toBe(true)
    expect(get('start').textContent).toBe('Sail again')
  })
})
