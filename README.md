# Monitor 修改版 · KimiCode+ 桌面版

KimiCode+ 官方增强插件 **Monitor**（基于适配版 1.1.8）的本地修改版，插件 id 为 `local.monitor-mod`。包含两项定制功能：侧栏额度条支持显示剩余百分比，会话用量与「子代理」分项按全量精确统计。

![面板预览](docs/preview.png)

## 安装

需要 Kimi Code Desktop 1.x 和 KimiCode+ 0.2.23 及以上（已在 0.2.32 验证）。

1. 先进入 Kimi Code「设置 → 插件 → KimiCode+」，停用官方 **Monitor**（`kimicode-plus.monitor`）。两者使用相同的侧栏元素 id，同时启用会互相冲突。
2. 点击右上角 **+ 本地安装**（部分版本显示为「安装本地增强插件」），选择本仓库目录，或下载 [Releases](https://github.com/1977807206/kimicode-monitor-mod/releases) 里的 zip 压缩包。
3. 核对能力与上游声明（申请 `metrics:read`、`ui:sidebar`、`ui:settings`、`storage` 四项），勾选授权并完成安装。
4. 安装后默认停用，在插件列表手动启用「Monitor 修改版」。额度显示方式、迷你模式与面板模块布局在「设置 → 插件 → KimiCode+ → Monitor 修改版 → 设置」及侧栏长按面板中调整。本插件有独立的配置存储，安装后会记住自己的显示偏好。

## 功能改动

### 1. 额度显示方式可选「剩余百分比」

- 在插件设置页的「额度显示方式」中选择「剩余百分比」或「已用百分比」，两个额度窗口共用一个开关。
- 「剩余百分比」模式下，进度条按剩余额度比例填充，条越短代表剩余额度越少。颜色按剩余量告警，剩余充足为绿色，紧张时转黄转红。
- 匀速参照小竖线在「剩余百分比」模式下同步镜像为剩余时间比例。比如窗口剩余一半时间时竖标在 50%，剩余时间过半时竖标靠右。

### 2. 会话用量与子代理全量精确统计

- 侧栏「输出」「输入」「缓存命中率」和「子代理」模块的代理、模型分项均按当前会话全部已完成的模型 step 计算，包含所有子代理的消耗。
- 首次切到某个会话时会通过核心 `cache.turns` 的 `before` 参数自动翻页读取完整历史，之后每分钟及回合结束时增量同步最新 step，并实时合并完成的新 step。
- 所有用量按「代理 id + stepId」去重后汇总，切换会话或重复拉取同一批历史记录不会重复计数。

## 指标口径说明

| 指标 | 统计范围 |
| --- | --- |
| 输出 | 当前会话全部 step（主代理 + 子代理）的输出 token 之和 |
| 输入 | 当前会话全部 step 的输入 token 之和（含缓存读取与缓存创建） |
| 缓存命中 | 当前会话全部 step 的缓存读取 token 除以全部输入 token |
| 速度 | 近期已完成 step 的解码速度样本，反映当前生成快慢 |
| 今日消耗 | 本机当天全部会话的总用量（沿用上游口径） |

「输出」「输入」默认在部分精简布局下处于隐藏状态，可在侧栏长按 Monitor 面板进入编辑模式，把它们或「子代理」模块拖入展开区域。

## 来源与许可

基于 KimiCode+ Monitor 1.1.8 修改，上游仓库 [wssz527/kimicode-plus](https://github.com/wssz527/kimicode-plus)（本插件基线对应核心 commit `570c6860ca86`）。Monitor 上游界面、样式与交互移植自 [bfjnbvf/kimi-code-monitor](https://github.com/bfjnbvf/kimi-code-monitor) v3.8.1（MIT License）。

本项目按 MIT License 发布，上游与第三方版权声明见 [LICENSE](LICENSE) 和 [NOTICE](NOTICE)。
