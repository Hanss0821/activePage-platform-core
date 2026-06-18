# Week 01 任务清单

按顺序完成。**由你实现；每步完成后可请求 review。**

参考快照：`reference/lucky_egg/`

## Step 0：环境准备

```bash
npm install
npm run typecheck
```

预期结果：starter 脚手架可通过类型检查（通用类型 + 最简校验）。

---

## Step 1：Contracts — 管理端 DTO

**文件：** `packages/contracts/src/activity.contract.ts`

参考代码仅作业务理解——本仓库的管理端 API 是新建的，不是从 H5 照搬。

任务：

1. 审阅 `CreateActivityRequest`、`UpdateActivityDraftRequest`、`PublishActivityRequest`
2. 决定 HTTP 边界上哪些字段保持 `unknown`
3. 按需补充缺失的响应类型（若建模 offline，可加 `OfflineActivityResponse`）
4. 保留 `ActivityRuntimeConfigResponse` 作为 H5 运行时输出形态（不确定时先用 `unknown[]` / `Record`）

**检查点：** `contracts` 包不依赖 `domain` 或 `renderer-schema`。

---

## Step 2：Domain — 核心模型

**文件：** `packages/activity-domain/src/activity.ts`

任务：

1. 定义 `ActivityDraft`、`Activity`、`ActivityEntity`——三种形态，不能互相 alias
2. 时间字段约定：domain 用 `Date`，entity 用 string，contracts 用 ISO string
3. 实现 `canPublish` / `canOffline`
4. 可选：实现 `resolveActivityRuntimeStatus`（结合发布状态与时间）

**阅读：** `reference/lucky_egg/views/index.vue`，理解活动生命周期（未开始 / 进行中 / 已结束）。

---

## Step 3：Domain — 发布命令

**文件：** `packages/activity-domain/src/publish.ts`

任务：

1. 定义 `PublishActivityCommand`、`PublishActivityResult`、`PublishVersion`
2. 实现 `publishActivityDomain`——状态必须通过 command 从 `draft` 变为 `published`
3. 用 reference 推导规则，替换 starter 里的 `validatePublishReady`：
   - `reference/lucky_egg/assets/static.js`（skin）
   - `reference/lucky_egg/lang/en.js`（lang）
   - `reference/lucky_egg/views/index.vue`（components）
   - `reference/lucky_egg/api/mockData.js`（business config）

**检查点：** domain 返回 `PublishValidationIssue[]`；业务失败用返回值表达，不要 throw。

---

## Step 4：Renderer schema — 组件

**文件：** `packages/renderer-schema/src/component-schema.ts`

任务：

1. 阅读 `reference/lucky_egg/views/index.vue` 的组件树
2. 用符合 lucky_egg 的形态替换 starter 里的通用 schema（如 `DrawPanelSchema` 等）
3. 导出 `ActivityComponentSchema` union
4. 标明哪些组件属于页面主体，哪些属于 overlay 弹窗

**提示：** reference 把 Tab 嵌在 `HeroBanner` 里——自行决定是建模为内嵌 tabs，还是独立的 `main_tab`。

---

## Step 5：Renderer schema — 皮肤

**文件：** `packages/renderer-schema/src/skin-schema.ts`

任务：

1. 阅读 `reference/lucky_egg/assets/static.js` 中的 `source` 对象，列出全部 key
2. 定义 `SkinSchema`（或 `LuckyEggSkinSchema`）：已知 key + index signature
3. 列出发布校验所需的 required keys（先少后多，逐步完善）

---

## Step 6：对齐发布校验

**文件：** `packages/activity-domain/src/publish.ts`（也可抽成 helper 模块）

任务：

1. 把校验逻辑接到你在 Step 4、5 定义的 schema / skin / lang 规则上
2. 手动模拟一份 mock draft：哪些会失败？哪些会通过？

---

## Step 7：自检

**文件：** `docs/weekly/week-01-self-audit-checklist.md`

逐项如实勾选，补齐缺口。

```bash
npm run typecheck
```

---

## Step 8：可选进阶

完成 Step 1–7 之后再做：

- `OfflineActivityCommand` + `offlineActivityDomain`
- 在 contracts 中补充运行时 API DTO（`activity_info`、`smash`、`ranking`）
- 在 `docs/decisions.md` 写一条 ADR，记录一个你做出的结构选择

---

## Week 01 不要做的事

- 不要在 `apps/api` 实现 API 路由
- 不要加 Zod（留给 Week 02）
- 不要实现 database / repository
- 不要修改 `reference/lucky_egg/` 或旧 H5 仓库

---

## 卡住时怎么问

请求 **提示** 或 **review**，不要请求完整实现。示例：

> 「我把 `SmashEggSection` 映射成 schema 了，这个 props 形态和 reference 对齐吗？」
