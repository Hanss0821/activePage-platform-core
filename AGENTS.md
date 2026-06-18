# activity-platform-core Agent Instructions

## Project Goal

Build a separate TypeScript + Node 20 training project that models a production-grade activity configuration and publishing platform.

The reference project is:

```text
D:\Project\Goome_H5\activePage
```

Use it only as read-only business reference. Do not edit, migrate, or copy its implementation into this repository.

## Current Training Focus

Week 01: establish type boundaries from a real activity sample.

Reference sample:

```text
D:\Project\Goome_H5\activePage\src\jackpot_lucky_egg
```

Abstract activity key in this repository:

```text
lucky_egg
```

## Engineering Rules

- Use TypeScript strict mode.
- Do not use `any` in domain, contracts, or schema packages.
- Treat external input as `unknown` until schema validation has passed.
- Keep DTO, Domain Model, Entity, and Response types separate.
- State changes must go through commands, not direct status mutation.
- Prefer small explicit modules over framework-heavy abstractions during early training.

## Repository Boundaries

- `packages/contracts`: API DTOs, response envelopes, error codes.
- `packages/activity-domain`: activity status, publish rules, domain objects.
- `packages/renderer-schema`: page component schema, skin schema, lang schema.
- `packages/sdk`: typed client surface for future admin/runtime consumers.
- `apps/api`: Node API service skeleton.

## Documentation Discipline

Keep these files updated when training advances:

```text
docs/roadmap.md
docs/context.md
docs/decisions.md
training/progress.md
training/handoff.md
training/continue-prompt.md
```
