# Monitor 修改版 仓库约定

README、展示图与发版通用规则遵循用户技能 `github-docs-release`，以下为本仓库具体参数。

## 打包与展示参数

- 正式安装包：`monitor-mod-<version>.zip`，zip 内文件位于根层级，固定 8 项：`plugin.json`、`renderer.js`、`settings.js`、`README.md`、`LICENSE`、`NOTICE`、`docs/preview.png`、`docs/preview-mini.png`。
- `AGENTS.md` 不进入安装包。`plugin.json` 的 `id` 固定为 `local.monitor-mod`，保证覆盖升级不丢用户配置。
- 展示图映射：产品本体是 Kimi Code 侧栏底部的 Monitor 面板。`docs/preview.png` 展示展开态（上方代理与缓存命中、下方宠物速度与双额度条），`docs/preview-mini.png` 展示底部固定区迷你态。
- 预览图不含会话正文或账号敏感信息。

## 同步约束

- 本仓库只存放构建后的发布产物与文档，源码与补丁在本地 `kimicode-plus` 克隆仓的 `plugins/monitor-src/` 维护（本地修改版基于上游 Monitor 1.1.8，插件 id 独立为 `local.monitor-mod`）。
- 代码行为变更后同步检查 README「功能改动」「默认布局」与 `NOTICE` 末尾「本地修改」段落。
- 与官方 `kimicode-plus.monitor` 侧栏 DOM id 冲突，安装文档必须保留「先停用官方 Monitor」提示。
