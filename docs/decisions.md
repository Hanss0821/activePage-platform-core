# Decisions

## 0001: Build a New Repository

Decision: keep this project independent from `D:\Project\Goome_H5\activePage`.

Reason: the training target is TypeScript + Node production architecture, not refactoring the existing Vue 2 H5 activity codebase.

## 0002: Use `jackpot_lucky_egg` as the First Sample

Decision: use the existing activity as business reference, abstracted as `lucky_egg`.

Reason: it contains activity info, draw behavior, reward pools, records, rank list, and dialogs. That is enough complexity for boundary modeling without starting from the most complex activity.

## 0003: No Admin UI in Week 01

Decision: Week 01 only creates contracts, domain types, schema types, and training documents.

Reason: the first training target is to understand boundaries before building screens or persistence.
