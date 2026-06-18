# lucky_egg Reference (Read-Only)

Business reference for Week 01 type boundaries. **Do not import this folder into runtime code.**

## Source Mapping

| This repository | Reference (read-only) |
|---|---|
| Activity key `lucky_egg` | `D:\Project\Goome_H5\activePage\src\jackpot_lucky_egg` |
| API prefix (H5 runtime) | `/api/recharge_lucky_egg` |

## Snapshot Layout

Copied from `jackpot_lucky_egg` for local diff review:

```text
reference/lucky_egg/
  api/           api.js, mockData.js, config.js, loading.js
  assets/        static.js (skin keys), style.scss
  lang/          en.js, id.js, index.js
  static/        data.js (egg_type enums, page constants)
  views/         index.vue (page composition)
  components/    Vue components referenced by index.vue
  docs/          lang_zh.csv
  README.md
  SNAPSHOT.md
```

## Boundary Reminder

| Layer | Reference source | Belongs in training repo |
|---|---|---|
| Skin | `assets/static.js` | `LuckyEggSkinSchema` |
| Lang | `lang/*.js` | `LuckyEggLangPack` + required keys |
| Page layout | `views/index.vue` | `LuckyEggPageSchema` |
| Business rules | `api/mockData.js` / `activity_info` fields | `LuckyEggBusinessConfig` |
| User state | `activity_info` user fields, `smash`, `ranking` | Runtime API contracts only |

## Refresh Snapshot

When the H5 reference activity changes, recopy from:

```powershell
$src = "D:\Project\Goome_H5\activePage\src\jackpot_lucky_egg"
$dst = "D:\Project\activity-platform-core\reference\lucky_egg"
@("api","assets","lang","static","views","components","docs") | ForEach-Object {
  Copy-Item -Path (Join-Path $src $_) -Destination (Join-Path $dst $_) -Recurse -Force
}
```
