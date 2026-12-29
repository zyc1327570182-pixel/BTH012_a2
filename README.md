# BTH012_a2
the assignment2 of the BTH012 homework

## 寻宝地图 · Treasure Hunt

[Play on GitHub Pages](https://zyc1327570182-pixel.github.io/BTH012_a2/)

Start at the compass. Find the blue gem on a random 15 × 15 map.
Press Enter or Start, then use the arrow keys, WASD, a swipe or a tap
on an adjacent tile. F toggles fullscreen. Visited tiles stay bright.
The eight surrounding tiles are dim. You must step on the gem to win.
Snow adds one extra point to the final travel cost. There is no time
limit or movement cap. Select Play again for a new map.

## Development

Use Node 24. Run `npm ci`, `npm run tests`, `npm run lint` and `npm start`.
The web app uses native HTML, CSS and ES modules. The template's Vitest
dependencies provide Vite for local development. Source is in html/src/
and the seven test files are in test/.

This adapts my Treasure Hunt exercise from labs 3–6. The six PNGs are
the original embedded images from lab 6. The map, keyboard movement,
visibility rules and exact goal check are adapted into classes. The
course project adds a welcome screen, fullscreen, touch input, replay,
snow travel cost and tests. AI assisted with restructuring, tests,
debugging and documentation. The course tooling comes from the
[assignment example](https://github.com/pobengtsson/bth012-2024-quest-for-mystic-gem).
The flat ESLint configuration calls its neostandard factory with browser and Node globals.

## Publishing

The workflow checks main and packages html/. The repository allows
deployments from gh-pages. After checks pass, run
`git subtree push --prefix=html origin gh-pages` from the project root.
GitHub's Pages build and deployment workflow publishes that branch.
