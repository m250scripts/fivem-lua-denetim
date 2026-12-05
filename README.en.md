# fivem-lua-denetim

Two small tools and a checklist for FiveM script developers.

- `src/ck.js`: Lua syntax checker, **CfxLua**-aware: understands `` `hash` `` literals but leaves backticks inside SQL strings
  alone (no false positives). Takes files or folders, scans recursively.
- `src/tara.js`: security **candidate** scanner (net events, `SELECT *`, SQL concatenation, `Wait(0)`, client-sent prices...).
  It does not judge; it produces a "look here" list.
- [CHECKLIST.en.md](CHECKLIST.en.md): server-authoritative design, net event validation, take-then-give, parameterized SQL,
  performance, pre-release checks. (Turkish: [KONTROL-LISTESI.md](KONTROL-LISTESI.md))

## Install

```bash
npm install
```

Requires Node.js 18+. Single dependency: `luaparse`.

## Usage

```bash
node src/ck.js resources/               # scan a folder
node src/ck.js a.lua b.lua --sessiz     # print errors only (--sessiz = quiet)
node src/tara.js resources/             # security candidates
npm test                                # self-test with the examples
```

Exit code: `0` clean, `1` errors/candidates found, `2` usage error. Suitable for CI or a git pre-commit hook.

`ornek/` has three files: `temiz.lua` (a clean validated example), `hatali.lua` (deliberately broken syntax),
`riskli.lua` (valid syntax, security candidates). Keep `ornek/` out of your own scans.

## Limits

- Syntax is checked against Lua 5.3 grammar. Runtime errors such as undefined variables or wrong `exports` calls are
  **not** caught; execute every path you change.
- The scanner matches patterns line by line; expect false positives and misses. It does not replace the checklist.

## License

MIT, copyright M250 Development. See [LICENSE](LICENSE).
