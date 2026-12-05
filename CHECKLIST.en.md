# FiveM Security and Quality Checklist

For every script you sell or publish. The scanner only shows candidates; verify each item by reading the code.

## 1. The server decides (server-authoritative)

- [ ] Money, items, vehicles, doors, loot, damage, permissions and crafting are decided **on the server**.
- [ ] Prices, amounts, coordinates, models and content sent by the client are **never trusted**; recompute on the server.
- [ ] Prices, rewards, chances, permissions and cooldowns live only in the server config. Shared config is visible to players.
- [ ] The client only draws, animates, runs NUI and reads input.

## 2. Net events and callbacks

Every `RegisterNetEvent` and every callback is reachable from outside; anybody can call it.

- [ ] **Type**: is each argument of the expected type (`type()`, `math.type()` for integers)?
- [ ] **Range**: are amounts bounded (negative, zero, huge)?
- [ ] **Distance**: is the player really near the point (server-side `GetEntityCoords(GetPlayerPed(source))`)?
- [ ] **Permission**: may this player do this (job, ace permission, ownership)?
- [ ] **Cooldown**: are rapid repeated calls blocked?
- [ ] **State**: is the action valid right now (already started? object still exists?)?
- [ ] Do **not** add `RegisterNetEvent` to server-internal events; `AddEventHandler` is enough.
- [ ] Copy `source` into a local at the start of the handler.

## 3. Take first, then give

- [ ] Take money/items first, then give the product; check the return value of each step.
- [ ] If giving fails, **refund** what was taken.
- [ ] Triggering twice must not spend the resource twice (lock or single-use record).
- [ ] On `playerDropped`, clear cooldown tables, locks and half-finished actions.

## 4. Database

- [ ] Queries are **parameterized** (`?` or `@name`); no string concatenation (`..`).
- [ ] No `SELECT *`; select only needed columns.
- [ ] Tables are created by a migration/install file, not by manual commands.
- [ ] Indexes on frequently queried columns; no queries inside loops.
- [ ] Return values of `await` variants are checked.

## 5. Performance

- [ ] Near-zero CPU when idle; measured `resmon` is low.
- [ ] No needless `Wait(0)` loops or threads; work event-driven.
- [ ] Distance-based adaptive waits: slow loop when far, faster when near.
- [ ] Entities, blips, NUI and listeners are cleaned up in `onResourceStop`.
- [ ] Server-side bulk work (looping all players) runs at a limited frequency.

## 6. Code layout

- [ ] Framework differences (ESX, QBCore, Qbox, standalone) live in one `bridge/` layer; the body is framework-agnostic.
- [ ] Config is split: client (visual) and server (prices, permissions). Nothing secret in the client config.
- [ ] Strings live in locale files, not in code.
- [ ] Declare each `local` before its first use (syntax stays valid but runtime value is `nil` otherwise).
- [ ] No global leaks (forgotten `local`); clean plain Lua.
- [ ] Each mechanic has one owner; the same logic is not written in two scripts.
- [ ] Export call syntax was tested (`exports.res:Fn()` vs `exports.res.Fn(...)`).

## 7. Before release

- [ ] `node src/ck.js <folder>` is clean.
- [ ] `node src/tara.js <folder>` candidates were all read; justified ones noted.
- [ ] Every new code path was executed at least once with fake data (syntax checks miss undefined variables).
- [ ] Restarted on a test server; no errors in F8 or the server console.
- [ ] README: install, dependencies, commands, config explanation.
- [ ] No numeric performance promises in public text.
