# BTH012_a2
the assignment2 of the BTH012 homework

## Tidekeeper

[Play the game](https://zyc1327570182-pixel.github.io/BTH012_a2/)

Recover all three lanterns and reach the lighthouse in at most 20 moves.
Start with Enter or Set sail. Steer with arrow keys, WASD or the on-screen
buttons. Each whirlpool entry takes one of three hull points. Rocks block
passage. Press F for fullscreen. Use the question mark for help.

## Development

Use Node 24. Run `npm ci`, `npm run tests`, `npm run lint`, then `npm start`.
The game uses native HTML, CSS and ES modules. Vite from the template's
Vitest dependencies serves the html folder locally. GitHub Actions publishes
that same folder to Pages. All asset URLs are relative to the project.

The six model classes do not depend on the DOM. The controls translate
input into game actions. The view redraws from game state after each action.
Vitest covers the rules and uses mock browser objects for the web APIs.

The tooling is based on the [course example](https://github.com/pobengtsson/bth012-2024-quest-for-mystic-gem).
The flat ESLint configuration invokes the supplied neostandard factory with
browser and Node globals. The workflow grants checkout read access.
AI assistance included the design, code, tests, debugging, original SVG icons
and the generated coastal illustration.

## Publishing updates

The course workflow checks main and packages html/. The repository allows
deployments from gh-pages. After the checks pass, run
`git subtree push --prefix=html origin gh-pages` from the project root.
GitHub's Pages build and deployment workflow publishes that branch.
