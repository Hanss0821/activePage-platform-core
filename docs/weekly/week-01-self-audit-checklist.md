# Week 01 Self-Audit Checklist

Use this **after you implement** Week 01 types. Compare your work against `reference/lucky_egg/`.

Do not treat this as an answer key — write your own types first, then check gaps.

## Reference Files to Read

| Question | Start here |
|---|---|
| Page has which sections? | `reference/lucky_egg/views/index.vue` |
| Skin keys? | `reference/lucky_egg/assets/static.js` |
| Lang keys? | `reference/lucky_egg/lang/en.js`, `lang/id.js` |
| Business config shape? | `reference/lucky_egg/api/mockData.js` |
| Runtime API surface? | `reference/lucky_egg/api/api.js` |
| Egg type constants? | `reference/lucky_egg/static/data.js` |

## Boundary Checklist

### HTTP / DTO (`packages/contracts`)

- [ ] Request types use `unknown` for untrusted nested payloads (`schema`, `businessConfig`)
- [ ] Response types use string timestamps (ISO), not `Date`
- [ ] `ActivityRuntimeConfigResponse` is separate from admin CRUD responses
- [ ] Error codes cover publish failures you care about

### Domain (`packages/activity-domain`)

- [ ] `ActivityDraft` is stronger than request DTO (your choice how much to type)
- [ ] `Activity` uses `Date` for time fields
- [ ] `ActivityEntity` uses snake_case + string timestamps
- [ ] Status changes go through commands, not direct mutation helpers
- [ ] `validatePublishReady` checks real rules from reference (not placeholder only)

### Renderer Schema (`packages/renderer-schema`)

- [ ] Component union matches reference page structure
- [ ] Skin schema reflects `static.js` (at least required keys you define)
- [ ] Draw/smash model matches reference (`egg_type` 1/2, not generic 1/10 draw)

### Config vs Runtime

Mark each reference field — publish config or runtime-only?

| Reference field | Your classification |
|---|---|
| `reward_type_mapping` | |
| `rank_reward_config` | |
| `task_config` | |
| `golden_egg_left` | |
| `recharge_total` | |
| `ranking_list` | |
| `skin` / `lang` in static files | |

## Acceptance Criteria (from week-01.md)

- [ ] No `any` in contracts, domain, renderer schema
- [ ] DTO / Domain / Entity / Response are not aliases
- [ ] `draft -> published -> offline` modeled
- [ ] `PublishActivityCommand` used for publish
- [ ] Publish validation reports schema / asset / lang issues

## Optional Stretch

- [ ] `OfflineActivityCommand` + domain function
- [ ] Runtime API response DTOs (snake_case) in contracts
- [ ] Document one ADR in `docs/decisions.md` for a choice you made
