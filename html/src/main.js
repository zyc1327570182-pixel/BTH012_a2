import { Game } from './Game.js'
import { bindControls } from './controls.js'
import { render } from './view.js'

const game = new Game()
const refresh = () => render(document, game)
bindControls(window, document, game, refresh)
refresh()
