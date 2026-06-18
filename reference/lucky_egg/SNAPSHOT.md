# Snapshot Metadata

- **Source path:** `D:\Project\Goome_H5\activePage\src\jackpot_lucky_egg`
- **Copied into:** `reference/lucky_egg/`
- **Purpose:** Read-only business reference for type boundary training
- **Rule:** Do not import or execute this code from `packages/` or `apps/`

## Primary Files for Type Review

| File | Training package mapping |
|---|---|
| `api/api.js` | `packages/contracts/src/lucky-egg/runtime.contract.ts` |
| `api/mockData.js` | `packages/contracts/src/lucky-egg/business-config.contract.ts` |
| `assets/static.js` | `packages/renderer-schema/src/lucky-egg/skin-schema.ts` |
| `lang/en.js`, `lang/id.js` | `packages/renderer-schema/src/lucky-egg/lang-keys.ts` |
| `static/data.js` | `packages/renderer-schema/src/lucky-egg/constants.ts` |
| `views/index.vue` | `packages/renderer-schema/src/lucky-egg/default-page-schema.ts` |
