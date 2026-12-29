import { describe, it, expect, vi, afterEach } from 'vitest'
import { Game } from '../html/src/Game.js'
import { bindControls, toggleFullscreen } from '../html/src/controls.js'
import { render } from '../html/src/view.js'

function element () {
  const handlers = {}
  const children = []
  return {
    handlers,
    children,
    dataset: {},
    addEventListener (type, handle) { handlers[type] = handle },
    setAttribute: vi.fn(),
    classList: { toggle: vi.fn() },
    close: vi.fn(),
    showModal: vi.fn(),
    replaceChildren () { children.length = 0 },
    append (child) { children.push(child) }
  }
}

function browser () {
  const nodes = {}
  const get = id => (nodes[id] ??= element())
  const start = { ...element(), dataset: { action: 'start' } }
  const win = element()
  const doc = {
    ...element(),
    documentElement: { requestFullscreen: vi.fn() },
    exitFullscreen: vi.fn(),
    getElementById: get,
    createElement: element,
    querySelectorAll: () => [start]
  }
  return { doc, win, get, start }
}

afterEach(() => vi.unstubAllGlobals())

describe('Browser controls', () => {
  it('routes keys, adjacent taps and swipes while rejecting distant taps and repeats', () => {
    const { doc, win, get } = browser()
    const game = new Game()
    const refresh = vi.fn()
    bindControls(win, doc, game, refresh)
    game.start(() => 0.5)
    const key = (key, repeat = false) => win.handlers.keydown({ key, repeat, target: {}, preventDefault: vi.fn() })
    key('W')
    key('ArrowRight')
    key('w', true)
    const events = get('map').handlers
    events.click({ target: { dataset: { x: '1', y: '1' } } })
    events.click({ target: { dataset: { x: '9', y: '6' } } })
    events.touchstart({ touches: [{ clientX: 10, clientY: 20 }] })
    const preventDefault = vi.fn()
    events.touchend({ changedTouches: [{ clientX: 10, clientY: 70 }], preventDefault })
    expect(preventDefault).toHaveBeenCalledOnce()
    expect(game.player.location).toBe(game.world.mapData[7][9])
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
    expect(get('notice').textContent).toContain('全屏')
  })

  it('starts from the welcome page with mocked window and document', async () => {
    const { doc, win, get, start } = browser()
    vi.stubGlobal('document', doc)
    vi.stubGlobal('window', win)
    await import('../html/src/main.js')
    expect(get('board').hidden).toBe(true)
    win.handlers.keydown({ key: 'Enter', target: {}, preventDefault: vi.fn() })
    expect(get('board').hidden).toBe(false)
    start.handlers.click()
    expect(get('map').children).toHaveLength(225)
  })
})

describe('View', () => {
  it('renders the original tiles, hides unexplored labels and shows the result', () => {
    const { doc, get } = browser()
    const game = new Game()
    game.start(() => 0)
    render(doc, game)
    const tiles = get('map').children
    expect(tiles[0].src).toBe('./assets/compass.png')
    expect(tiles[0].classList.toggle).toHaveBeenCalledWith('current', true)
    expect(tiles[15].alt).toBe('gem')
    expect(tiles[224].alt).toBe('')
    game.movePlayer('down')
    render(doc, game)
    expect(get('finish').showModal).toHaveBeenCalledOnce()
    expect(get('result').textContent).toContain('1 步')
  })
})
