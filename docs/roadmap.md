# Roadmap

## Phase 1: Type Boundaries and Domain Modeling

Weeks 1-4 focus on modeling real activity data without building a full UI.

- Week 01: DTO, Domain, Entity, Response separation for `lucky_egg`.
- Week 02: runtime validation and request parsing.
- Week 03: component schema and renderer contract.
- Week 04: API contract and runtime config output.

## Phase 2: Node API Skeleton

Weeks 5-8 build the first API boundary.

- Controller, Service, Repository separation.
- Standard error model.
- In-memory repository first.
- Runtime config endpoint.

## Phase 3: Persistence and Consistency

Weeks 9-12 introduce database and transactional publish behavior.

- Activity tables.
- Draft and publish version tables.
- Audit logs.
- Publish transaction.
- Idempotency and repeat-submit handling.

## Phase 4: Admin and Tests

Weeks 13-16 add a simple Vue 3 admin surface and meaningful tests.

- Activity list.
- Draft editor.
- Publish/offline operations.
- Domain tests.
- API tests.

## Phase 5: Delivery Loop

Weeks 17-20 close the production loop.

- Build artifacts.
- Environment validation.
- Docker.
- Health check.
- Logs.
- Troubleshooting guide.
