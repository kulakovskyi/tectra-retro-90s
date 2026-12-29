# Architecture

One Angular app and many small libraries in plain folders. There is no monorepo tool: the Angular CLI builds the app, `tsconfig.base.json` holds the aliases, and two checks keep the layers apart.

```
apps/retro-90s                               app      bootstrap, routes, global styles
libs/retro-pages/shell                       shell    layout, menu, settings, page routes, effect and program stages
libs/retro-pages/<page>/shell                shell    one page and its route, loaded lazily
libs/retro-pages/games/features/<game>       feature  one arcade game
libs/retro-pages/programs/features/<name>    feature  one program of the START menu, loaded when opened
libs/retro-pages/effects/features/<name>     feature  one disaster or screen effect, big ones loaded when they strike
libs/retro-pages/desktop/features/<name>     feature  taskbar, music player, pager, ads and other parts of the frame
libs/retro-pages/shared/<capability>         shared   audio, stickers, chaos, navigation, banner-ad, app-core
libs/ui-kit/<component>                      ui       pixel sprites, word art, fire line, program window
libs/core-utils/<name>                       util     frame loop, stored signal
```

## Who may import whom

| Kind    | May import                       |
| ------- | -------------------------------- |
| app     | shell, shared, ui, util          |
| shell   | shell, feature, shared, ui, util |
| feature | shared, ui, util                 |
| shared  | shared, ui, util                 |
| ui      | ui, util                         |
| util    | util                             |

The kind of a library follows from its folder, see `tools/architecture.mjs`. `ui-kit` and `core-utils` know nothing about the site. A feature never imports another feature: what two of them need goes to `shared/<capability>`.

## Inside a library

```
src/index.ts                       the only barrel, exports what others need
src/lib/modules/<name>/            <name>.component.ts, .html, .scss
src/lib/services/                  *.service.ts
src/lib/types/                     *.interface.ts, the only place for types
src/lib/data/                      *.data.ts, constants
src/lib/functions/                 *.function.ts
src/lib/providers/, src/lib/routes/
```

- Imports inside a library are relative, imports of another library go through its alias: `@retro-pages/games/snake`, `@retro-pages/shared/audio`, `@ui-kit/pixel-sprite`, `@core-utils/frame-loop`.
- Services of the whole site come from `provideRetroCore()` in `shared/app-core`. Services of the layout are provided by the layout component. `providedIn: 'root'` is only for `ui-kit`.
- Components use signals, `inject()` and OnPush. No comments, names explain.

## Checks

| Command             | What it checks                                                              |
| ------------------- | --------------------------------------------------------------------------- |
| `npm run structure` | folders, file names, aliases, one barrel per library, circular dependencies |
| `npm run lint`      | ESLint with the `architecture/module-boundaries` rule from `tools/eslint`   |
| `npm run check`     | both of them and the production build                                       |

## New page

1. Create `libs/retro-pages/<page>/shell` with a component and `<page>.routes.ts`.
2. Add the alias `@retro-pages/<page>/shell` to `tsconfig.base.json`.
3. Add the route to `retro.routes.ts` and the menu entry to `RETRO_PAGES` in `shared/navigation`.
