# Week 01: Type Boundaries from a Real Activity

## Reference

Read-only reference activity:

```text
reference/lucky_egg/
```

Original H5 path (do not edit):

```text
D:\Project\Goome_H5\activePage\src\jackpot_lucky_egg
```

Abstract name in this repository:

```text
lucky_egg
```

## Goal

Build the first set of TypeScript boundaries for an activity platform.

The point is not to make endpoints work yet. The point is to separate data shapes that belong to different system boundaries.

## Required Outputs

- `CreateActivityRequest`
- `UpdateActivityDraftRequest`
- `ActivityResponse`
- `ActivityErrorCode`
- `ActivityDraft`
- `Activity`
- `ActivityEntity`
- `PublishActivityCommand`
- `ActivityComponentSchema`

## Boundary Questions

Answer these during implementation:

1. Which fields come from HTTP input?
2. Which fields are domain-owned and cannot be trusted from the client?
3. Which fields are database persistence details?
4. Which fields are runtime output for H5?
5. Which status transitions are valid?
6. Which publish failures should be explicit error codes?

## Acceptance Criteria

- No `any` in contracts, domain, or renderer schema.
- DTO, Domain, Entity, and Response types are not aliases of each other.
- `draft -> published -> offline` is modeled explicitly.
- Publishing uses `PublishActivityCommand`.
- Publish validation can report missing schema, assets, or language keys.

## How to Work This Week

Follow the step-by-step guide:

```text
training/week-01-tasks.md
```

When you finish a step, run:

```bash
npm run typecheck
```

Self-check against reference:

```text
docs/weekly/week-01-self-audit-checklist.md
```
