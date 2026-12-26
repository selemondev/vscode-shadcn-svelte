# Change Log

All notable changes to the "vscode-shadcn-svelte" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## v3.0.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v1.1.0...v3.0.0)

### 🏡 Chore

- **release:** V2.0.0 ([01217cb](https://github.com/selemondev/vscode-shadcn-svelte/commit/01217cb))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v2.0.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v1.1.0...v2.0.0)

## v1.1.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v1.0.0...v1.1.0)

### 🩹 Fixes

- Updated cwdFromConfig to use extension config ([9df8517](https://github.com/selemondev/vscode-shadcn-svelte/commit/9df8517))
- Resolve shadcn-svelte.cwd without prefixing absolute paths ([ba4a196](https://github.com/selemondev/vscode-shadcn-svelte/commit/ba4a196))
- Respect SvelteKit import aliases in Svelte 4 and 5 snippets ([3159e61](https://github.com/selemondev/vscode-shadcn-svelte/commit/3159e61))
- Preserve toggle imports and handle project alias paths safely ([a1a0a5b](https://github.com/selemondev/vscode-shadcn-svelte/commit/a1a0a5b))
- Use the VS Code API to escape snippet text ([a5c4c42](https://github.com/selemondev/vscode-shadcn-svelte/commit/a5c4c42))

### 📖 Documentation

- Exclude update downloads from VS Code downloads badge ([5d446b7](https://github.com/selemondev/vscode-shadcn-svelte/commit/5d446b7))
- Refresh badge figures ([9ad80d9](https://github.com/selemondev/vscode-shadcn-svelte/commit/9ad80d9))

### 🏡 Chore

- Update dependencies ([8f62919](https://github.com/selemondev/vscode-shadcn-svelte/commit/8f62919))
- **deps-dev:** Bump @typescript-eslint/eslint-plugin ([#171](https://github.com/selemondev/vscode-shadcn-svelte/pull/171))
- Sync upstream snippets ([1c731b0](https://github.com/selemondev/vscode-shadcn-svelte/commit/1c731b0))

### ❤️ Contributors

- Selemondev ([@selemondev](https://github.com/selemondev))
- Selemon Brahanu ([@selemondev](https://github.com/selemondev))
- Cheekysim <minecraftcheekysim@gmail.com>

## Unreleased

### 🩹 Fixes

- Use the aliases in `components.json` for Svelte 4 and 5 import snippets. Fall back to `#lib` when `package.json` maps `#lib/*`, and keep `$lib` as the default. Accepting a suggestion now replaces the full snippet prefix. ([#178](https://github.com/selemondev/vscode-shadcn-svelte/issues/178))
- Resolve `shadcn-svelte.cwd` from an absolute path, a workspace-relative path, or `${workspaceFolder}/...`. `terminal.integrated.cwd` is no longer read.

## v1.0.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.10...v1.0.0)

### 🏡 Chore

- Lint package.json file ([54f1580](https://github.com/selemondev/vscode-shadcn-svelte/commit/54f1580))
- Migrate package manager from pnpm to bun ([da3ea51](https://github.com/selemondev/vscode-shadcn-svelte/commit/da3ea51))
- Add automd badges ([50d40ed](https://github.com/selemondev/vscode-shadcn-svelte/commit/50d40ed))

### ❤️ Contributors

- Selemondev ([@selemondev](https://github.com/selemondev))

## v0.6.10

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.9...v0.6.10)

### 🚀 Enhancements

- Add Update Components command to update installed components ([f243bd4](https://github.com/selemondev/vscode-shadcn-svelte/commit/f243bd4))

### 🏡 Chore

- Ignore generated coverage output ([cf0fab7](https://github.com/selemondev/vscode-shadcn-svelte/commit/cf0fab7))
- Sync upstream snippets ([9e7d65b](https://github.com/selemondev/vscode-shadcn-svelte/commit/9e7d65b))
- Sync upstream snippets ([5531ad2](https://github.com/selemondev/vscode-shadcn-svelte/commit/5531ad2))
- Update dependencies ([6f67c5e](https://github.com/selemondev/vscode-shadcn-svelte/commit/6f67c5e))
- Fix pnpm version mismatch ([d96e79a](https://github.com/selemondev/vscode-shadcn-svelte/commit/d96e79a))

### ✅ Tests

- Add vitest setup and initial coverage cases ([27fa95c](https://github.com/selemondev/vscode-shadcn-svelte/commit/27fa95c))
- Finalize coverage improvements ([586dde8](https://github.com/selemondev/vscode-shadcn-svelte/commit/586dde8))
- Address validation feedback ([bbe7c9c](https://github.com/selemondev/vscode-shadcn-svelte/commit/bbe7c9c))
- Resolve final review comments ([1001c80](https://github.com/selemondev/vscode-shadcn-svelte/commit/1001c80))

### 🤖 CI

- Add pull request workflow ([a088e3d](https://github.com/selemondev/vscode-shadcn-svelte/commit/a088e3d))
- Use non-mutating validation steps ([7e6cfba](https://github.com/selemondev/vscode-shadcn-svelte/commit/7e6cfba))

### ❤️ Contributors

- Selemondev ([@selemondev](https://github.com/selemondev))

## v0.6.9

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.8...v0.6.9)

### 💅 Refactors

- Email address' contact for bug reports ([86f1d38](https://github.com/selemondev/vscode-shadcn-svelte/commit/86f1d38))
- Update vscode engine version and add usage code snippets for cmd intellisense ([42c1062](https://github.com/selemondev/vscode-shadcn-svelte/commit/42c1062))
- Update Form snippets syntax ([07c73ff](https://github.com/selemondev/vscode-shadcn-svelte/commit/07c73ff))

### 📖 Documentation

- Document import path suffix inclusion and exclusion feature ([ce6d7ff](https://github.com/selemondev/vscode-shadcn-svelte/commit/ce6d7ff))

### 🏡 Chore

- Sync upstream snippets ([d4b4937](https://github.com/selemondev/vscode-shadcn-svelte/commit/d4b4937))

### ❤️ Contributors

- Selemondev ([@selemondev](https://github.com/selemondev))

## v0.6.8

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.7...v0.6.8)

### 💅 Refactors

- Split completion provider and apply index.js import setting ([21a40b7](https://github.com/selemondev/vscode-shadcn-svelte/commit/21a40b7))

### 🏡 Chore

- Add node type to tsconfig.json ([a82d3a7](https://github.com/selemondev/vscode-shadcn-svelte/commit/a82d3a7))
- Refresh manifest ([c40ae79](https://github.com/selemondev/vscode-shadcn-svelte/commit/c40ae79))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.7

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.6...v0.6.7)

### 🩹 Fixes

- Resolve UI snippet imports from components.json aliases ([311b3e3](https://github.com/selemondev/vscode-shadcn-svelte/commit/311b3e3))
- Alias regex ([c6f79c9](https://github.com/selemondev/vscode-shadcn-svelte/commit/c6f79c9))

### 🏡 Chore

- Refresh manifest ([bb4cefc](https://github.com/selemondev/vscode-shadcn-svelte/commit/bb4cefc))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.6

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.5...v0.6.6)

### 🏡 Chore

- Update publish workflow ([d521d57](https://github.com/selemondev/vscode-shadcn-svelte/commit/d521d57))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.5

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.4...v0.6.5)

### 🏡 Chore

- Update publish workflow ([cd235a7](https://github.com/selemondev/vscode-shadcn-svelte/commit/cd235a7))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.4

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.3...v0.6.4)

### 🏡 Chore

- Update publish workflow ([8ca7de7](https://github.com/selemondev/vscode-shadcn-svelte/commit/8ca7de7))
- Refresh manifest ([f1164e5](https://github.com/selemondev/vscode-shadcn-svelte/commit/f1164e5))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.3

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.2...v0.6.3)

### 🏡 Chore

- Update workflows ([9199297](https://github.com/selemondev/vscode-shadcn-svelte/commit/9199297))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.2

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.1...v0.6.2)

### 🏡 Chore

- Update publish workflow ([4dbcb93](https://github.com/selemondev/vscode-shadcn-svelte/commit/4dbcb93))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.1

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.6.0...v0.6.1)

### 🚀 Enhancements

- Add support for automatic reload of latest components, usage and import snippets ([2abce4d](https://github.com/selemondev/vscode-shadcn-svelte/commit/2abce4d))
- Add upstream sync workflow ([a0ce94b](https://github.com/selemondev/vscode-shadcn-svelte/commit/a0ce94b))

### 📖 Documentation

- Update documentation ([4c933ee](https://github.com/selemondev/vscode-shadcn-svelte/commit/4c933ee))

### 🏡 Chore

- **release:** V0.6.0 ([67de3b5](https://github.com/selemondev/vscode-shadcn-svelte/commit/67de3b5))
- **vscode-types:** Downgrade @types/vscode version for compatibility with vscode engine ([34435bc](https://github.com/selemondev/vscode-shadcn-svelte/commit/34435bc))
- **icon:** Fix extension icon path ([f563874](https://github.com/selemondev/vscode-shadcn-svelte/commit/f563874))
- Update deloy scripts ([24e0f59](https://github.com/selemondev/vscode-shadcn-svelte/commit/24e0f59))
- **scripts:** Fix deploy script keys ([070d582](https://github.com/selemondev/vscode-shadcn-svelte/commit/070d582))
- Update deploy scripts ([b2906b1](https://github.com/selemondev/vscode-shadcn-svelte/commit/b2906b1))
- Update build:ci script ([8dee420](https://github.com/selemondev/vscode-shadcn-svelte/commit/8dee420))
- Refresh upstream manifest ([669abbe](https://github.com/selemondev/vscode-shadcn-svelte/commit/669abbe))
- Refresh upstream manifest ([5a7513b](https://github.com/selemondev/vscode-shadcn-svelte/commit/5a7513b))
- Add and update release scripts ([315d4ee](https://github.com/selemondev/vscode-shadcn-svelte/commit/315d4ee))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.6.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.5.6...v0.6.0)

### 🩹 Fixes

- User's cwd preference ([ba6847b](https://github.com/selemondev/vscode-shadcn-svelte/commit/ba6847b))

### 🏡 Chore

- **deps-dev:** Bump @typescript-eslint/eslint-plugin ([63386d9](https://github.com/selemondev/vscode-shadcn-svelte/commit/63386d9))
- **deps-dev:** Bump @types/node from 20.17.13 to 24.3.1 ([eb8b53a](https://github.com/selemondev/vscode-shadcn-svelte/commit/eb8b53a))
- **deps-dev:** Bump @types/vscode from 1.85.0 to 1.103.0 ([c579609](https://github.com/selemondev/vscode-shadcn-svelte/commit/c579609))
- **deps-dev:** Bump @typescript-eslint/parser from 6.21.0 to 8.43.0 ([99b4972](https://github.com/selemondev/vscode-shadcn-svelte/commit/99b4972))
- **deps-dev:** Bump @types/node from 24.3.1 to 24.6.0 ([871e2ae](https://github.com/selemondev/vscode-shadcn-svelte/commit/871e2ae))
- **deps-dev:** Bump @typescript-eslint/parser from 8.43.0 to 8.45.0 ([3ca4303](https://github.com/selemondev/vscode-shadcn-svelte/commit/3ca4303))
- **deps-dev:** Bump eslint from 8.57.1 to 9.36.0 ([4c79fdf](https://github.com/selemondev/vscode-shadcn-svelte/commit/4c79fdf))
- **deps-dev:** Bump esbuild from 0.25.9 to 0.25.10 ([2b16cb3](https://github.com/selemondev/vscode-shadcn-svelte/commit/2b16cb3))
- **deps-dev:** Bump eslint from 9.36.0 to 9.37.0 ([9794ea3](https://github.com/selemondev/vscode-shadcn-svelte/commit/9794ea3))
- **eslint:** Migrate to Eslint v9 file structure ([4feb4ee](https://github.com/selemondev/vscode-shadcn-svelte/commit/4feb4ee))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.5.5

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.5.4...v0.5.5)

### 💅 Refactors

- Resolve types config ([edc9b48](https://github.com/selemondev/vscode-shadcn-svelte/commit/edc9b48))

### 🏡 Chore

- **deps-dev:** Bump typescript from 5.7.3 to 5.9.2 ([5dfadf4](https://github.com/selemondev/vscode-shadcn-svelte/commit/5dfadf4))
- **deps-dev:** Bump @types/vscode from 1.96.0 to 1.103.0 ([46f44cb](https://github.com/selemondev/vscode-shadcn-svelte/commit/46f44cb))
- **deps-dev:** Bump esbuild from 0.24.2 to 0.25.9 ([3250f81](https://github.com/selemondev/vscode-shadcn-svelte/commit/3250f81))
- **deps-dev:** Bump @typescript-eslint/eslint-plugin ([78e4c0a](https://github.com/selemondev/vscode-shadcn-svelte/commit/78e4c0a))
- Update dependencies ([2c7a86d](https://github.com/selemondev/vscode-shadcn-svelte/commit/2c7a86d))
- Update version ([6d40df5](https://github.com/selemondev/vscode-shadcn-svelte/commit/6d40df5))
- Lint ([dd50478](https://github.com/selemondev/vscode-shadcn-svelte/commit/dd50478))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.5.3

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.5.2...v0.5.3)

### 💅 Refactors

- # 58 refactor bun's lockfile name from bun.lockb to bun.lock ([c2bdc36](https://github.com/selemondev/vscode-shadcn-svelte/commit/c2bdc36))

### 🏡 Chore

- **release:** V0.5.2 ([13dfe29](https://github.com/selemondev/vscode-shadcn-svelte/commit/13dfe29))
- Add deployment scripts ([c845c47](https://github.com/selemondev/vscode-shadcn-svelte/commit/c845c47))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.5.2

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.5.1...v0.5.2)

### 💅 Refactors

- Remove popup ([056fa64](https://github.com/selemondev/vscode-shadcn-svelte/commit/056fa64))

### 🏡 Chore

- Refactor scripts ([664e5c0](https://github.com/selemondev/vscode-shadcn-svelte/commit/664e5c0))
- Fix typo ([dddf845](https://github.com/selemondev/vscode-shadcn-svelte/commit/dddf845))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.5.1

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.5.0...v0.5.1)

### 💅 Refactors

- Workspace showQuickPick logic ([49250f0](https://github.com/selemondev/vscode-shadcn-svelte/commit/49250f0))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.5.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.4.0...v0.5.0)

### 🚀 Enhancements

- Support multiple workspaces ([ba1723e](https://github.com/selemondev/vscode-shadcn-svelte/commit/ba1723e))

### 🏡 Chore

- Release v0.4.0 ([32cb538](https://github.com/selemondev/vscode-shadcn-svelte/commit/32cb538))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.2.0

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.14...v0.2.0)

### 🏡 Chore

- Release stable version ([ffe708b](https://github.com/selemondev/vscode-shadcn-svelte/commit/ffe708b))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.14

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.13...v0.1.14)

### 🚀 Enhancements

- Add snipprts ([342d7d8](https://github.com/selemondev/vscode-shadcn-svelte/commit/342d7d8))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.13

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.12...v0.1.13)

### 💅 Refactors

- Use esbuild instead of tsup ([341f8d6](https://github.com/selemondev/vscode-shadcn-svelte/commit/341f8d6))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.12

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.11...v0.1.12)

### 💅 Refactors

- Commands ([cd2604f](https://github.com/selemondev/vscode-shadcn-svelte/commit/cd2604f))

### 📖 Documentation

- Update README.md ([3d95340](https://github.com/selemondev/vscode-shadcn-svelte/commit/3d95340))
- Update README.md ([229fc1f](https://github.com/selemondev/vscode-shadcn-svelte/commit/229fc1f))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>
- Selemon Brahanu ([@selemondev](http://github.com/selemondev))

## v0.1.11

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.10...v0.1.11)

### 🏡 Chore

- Refactor contributes ([cb67018](https://github.com/selemondev/vscode-shadcn-svelte/commit/cb67018))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.10

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.9...v0.1.10)

### 🏡 Chore

- Change vscode engine version ([7dd0286](https://github.com/selemondev/vscode-shadcn-svelte/commit/7dd0286))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.9

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.8...v0.1.9)

### 🏡 Chore

- Change vscode engine version ([8cf7e82](https://github.com/selemondev/vscode-shadcn-svelte/commit/8cf7e82))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.8

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.7...v0.1.8)

### 🏡 Chore

- Change vscode engine version ([2a91cd2](https://github.com/selemondev/vscode-shadcn-svelte/commit/2a91cd2))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.7

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.6...v0.1.7)

### 🏡 Chore

- Update deps ([0bd875f](https://github.com/selemondev/vscode-shadcn-svelte/commit/0bd875f))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.6

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.5...v0.1.6)

### 🏡 Chore

- Update deps ([def9035](https://github.com/selemondev/vscode-shadcn-svelte/commit/def9035))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.5

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.4...v0.1.5)

### 🏡 Chore

- Change vscode engine version ([9a299fd](https://github.com/selemondev/vscode-shadcn-svelte/commit/9a299fd))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.4

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/ls...v0.1.4)

## v0.1.3

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.1...v0.1.3)

### 🚀 Enhancements

- Add support for Svelte version 5 ([5afcbb6](https://github.com/selemondev/vscode-shadcn-svelte/commit/5afcbb6))
- Add Svelte 5 registry API endpoint ([0985c32](https://github.com/selemondev/vscode-shadcn-svelte/commit/0985c32))
- Add sidebar and input-otp snippets ([dbca8ac](https://github.com/selemondev/vscode-shadcn-svelte/commit/dbca8ac))
- Add Shadcn@next import and help code snippets ([0baecfd](https://github.com/selemondev/vscode-shadcn-svelte/commit/0baecfd))

### 🩹 Fixes

- Command not found error ([3b00371](https://github.com/selemondev/vscode-shadcn-svelte/commit/3b00371))

### 📖 Documentation

- Document shadcn-svelte@next snippets ([8ac9206](https://github.com/selemondev/vscode-shadcn-svelte/commit/8ac9206))

### 🏡 Chore

- Add deploy script ([0470328](https://github.com/selemondev/vscode-shadcn-svelte/commit/0470328))
- **release:** V0.1.2 ([b25bb31](https://github.com/selemondev/vscode-shadcn-svelte/commit/b25bb31))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.1.2

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Add support for Svelte version 5 ([5afcbb6](https://github.com/selemondev/vscode-shadcn-svelte/commit/5afcbb6))
- Add Svelte 5 registry API endpoint ([0985c32](https://github.com/selemondev/vscode-shadcn-svelte/commit/0985c32))
- Add sidebar and input-otp snippets ([dbca8ac](https://github.com/selemondev/vscode-shadcn-svelte/commit/dbca8ac))
- Add Shadcn@next import and help code snippets ([0baecfd](https://github.com/selemondev/vscode-shadcn-svelte/commit/0baecfd))

### 📖 Documentation

- Document shadcn-svelte@next snippets ([8ac9206](https://github.com/selemondev/vscode-shadcn-svelte/commit/8ac9206))

### 🏡 Chore

- Add deploy script ([0470328](https://github.com/selemondev/vscode-shadcn-svelte/commit/0470328))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.0.8

[compare changes](https://github.com/selemondev/vscode-shadcn-svelte/compare/v0.0.7...v0.0.8)

### 🚀 Enhancements

- Add -cwd arg support for shadcn-svelte" ([715b01e](https://github.com/selemondev/vscode-shadcn-svelte/commit/715b01e))
- Add Sonner component snippets ([6971883](https://github.com/selemondev/vscode-shadcn-svelte/commit/6971883))
- **snippets:** Add Carousel snippets ([73c849a](https://github.com/selemondev/vscode-shadcn-svelte/commit/73c849a))

### 🩹 Fixes

- Dropdown menu import snippet ([633c10d](https://github.com/selemondev/vscode-shadcn-svelte/commit/633c10d))

### 💅 Refactors

- **bundler:** Migrate from webpack to tsup ([7500f06](https://github.com/selemondev/vscode-shadcn-svelte/commit/7500f06))

### 📖 Documentation

- Update README.md ([25673ad](https://github.com/selemondev/vscode-shadcn-svelte/commit/25673ad))
- Update README.md ([2e98770](https://github.com/selemondev/vscode-shadcn-svelte/commit/2e98770))

### 🏡 Chore

- Remove pnpm lock-file ([851dce9](https://github.com/selemondev/vscode-shadcn-svelte/commit/851dce9))
- **app:** Remove unnecessary files ([5fe0f3e](https://github.com/selemondev/vscode-shadcn-svelte/commit/5fe0f3e))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## v0.0.6


### 🩹 Fixes

- Component dollar sign ($) import ([c4ddc57](https://github.com/selemondev/vscode-shadcn-svelte/commit/c4ddc57))

### 💅 Refactors

- Display name ([a1f80f5](https://github.com/selemondev/vscode-shadcn-svelte/commit/a1f80f5))

### 📖 Documentation

- Update docs ([50540b5](https://github.com/selemondev/vscode-shadcn-svelte/commit/50540b5))
- Update docs ([e2ddace](https://github.com/selemondev/vscode-shadcn-svelte/commit/e2ddace))

### 🏡 Chore

- Bumpp version ([4b52039](https://github.com/selemondev/vscode-shadcn-svelte/commit/4b52039))

### ❤️ Contributors

- Selemondev <selemondev19@gmail.com>

## [Unreleased]

- Initial release
