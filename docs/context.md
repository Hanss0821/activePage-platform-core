# Context

This repository is a fresh training project for TypeScript + Node 20 production capability.

It is not part of the Goome H5 activity repository. The old repository is used only as a source of real business patterns, especially activity modules such as:

- `super_coin_rebate_week`
- `jackpot_lucky_egg`
- `zodiak_galaksi`
- `football_grand_carnival`

The first concrete sample is `jackpot_lucky_egg`, abstracted here as `lucky_egg`.

## Why This Project Exists

The training goal is to move from "can write TypeScript business code" to "can design and maintain a production-grade TypeScript + Node service boundary".

This requires practicing:

- runtime validation
- DTO/domain/entity separation
- status transitions as commands
- API contracts
- repository boundaries
- publish/version consistency
- tests around business rules
- deployable service structure

## Non-Goals

- Do not rebuild the existing H5 pages.
- Do not migrate Vue 2 activity code.
- Do not create a full low-code drag-and-drop editor in the first phase.
- Do not optimize for complex type gymnastics.
