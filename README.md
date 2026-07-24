# Text2SQL UI Plugin

> Vben Admin（`web-antdv-next`）前端插件 —— Text2SQL 数据集 / 数据表 / Few-shot 样例管理界面。需与后端 [text2sql](https://github.com/dividduang/text2sql) 插件配套。

## 功能特性

- **数据集管理**：新增 / 编辑 / 删除 / 启停
- **数据表挑选**：从目标库选表入数据集，查看列信息
- **Few-shot 样例管理**：question → SQL 样例维护
- **自然语言查询**：在数据集上提问，返回 SQL + 结果
- **i18n**：中英双语（`langs/zh-CN`、`langs/en-US`）

## 依赖

- `web-antdv-next`（Vben Admin 主应用）
- `ai_ui` 前端插件（本插件 `plugin.toml` 标注：需与 ai_ui 一同安装）
- 后端 [text2sql](https://github.com/dividduang/text2sql) 插件（提供 `/api/v1/text2sql/*`）

## 目录结构

```
text2sql/
├── plugin.toml                      # 插件清单
├── routes/index.ts                  # 静态路由兜底（/plugins/ai/text2sql）
├── api/index.ts                     # API 调用
├── views/text2sql/
│   ├── index.vue                    # 主页面（左右分栏：数据集列表 + 表/样例管理）
│   ├── data.ts                      # 表格列 / 表单 schema
│   ├── dataset-tables-pane.vue      # 数据表挑选面板
│   └── dataset-examples-pane.vue    # Few-shot 样例面板
└── langs/{zh-CN,en-US}/text2sql.json
```

## 部署方法

### 1. 放入插件目录

```text
apps/web-antdv-next/src/plugins/text2sql
```

> ⚠️ **目录名必须是 `text2sql`（不要带 `_ui` 后缀）**。原因：
>
> 1. 后端 `sys_menu` 的 `component` 字段是 `/plugins/text2sql/views/text2sql/index`，Vben 用 `import.meta.glob('../../plugins/**/*.vue')` 按目录名匹配组件；
> 2. FBA 前端 access 模式为 `backend`，路由由后端菜单驱动 —— 目录名不匹配会导致组件匹配不到、页面空白，且不报错。

### 2. 后端菜单注册

前端路由靠后端 `sys_menu` 驱动。确保后端 text2sql 插件的 `init.sql` 已执行（在 **AI → 数据集管理** 下注册 `Text2SqlDataset`，path=`/plugins/ai/text2sql`），且菜单已分配给当前用户角色（超管可见全部）。不单独挂「Text2SQL」顶级菜单。

### 3. 启动前端

```bash
cd apps/web-antdv-next
pnpm dev
```

路由由 `src/router/routes/index.ts` 的 `import.meta.glob('../../plugins/**/routes/*.ts')` 自动扫描，无需手动注册。首次接入或调整了插件目录后，重启 `pnpm dev`。

## 接口对应

`api/index.ts` 调用 `/api/v1/text2sql/*`：`datasets` / `tables` / `selected-tables` / `examples` 的 CRUD。

## 常见问题

| 现象 | 排查 |
| --- | --- |
| 侧栏 AI 下没有「数据集管理」 | 后端 `init.sql` 未执行；ai 菜单 `PluginAI` 不存在；或菜单未分配给当前角色 |
| 访问 `/plugins/ai/text2sql` 白屏 / 404 | 插件目录名不是 `text2sql`（带 `_ui` 会匹配不到组件）；或后端菜单 `component` 仍是旧路径 |
| `Failed to resolve import '#/...'` | 该插件目录下残留了 `package.json` / `tsconfig.json`（独立仓库遗留，删除即可，与其他插件保持一致） |

## 配套后端

后端见 [text2sql](https://github.com/dividduang/text2sql)，放入 `backend/plugin/text2sql`。
