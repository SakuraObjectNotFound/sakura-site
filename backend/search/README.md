# Sakura 私有资料问答

## 在工作机使用

如已在工作机配置 `~/sakura-ai` 快捷命令，可以通过 Tailscale SSH 在 GCP 执行以下操作。切换开关会改变开机自启状态。首次开启要等待索引就绪。

```bash
~/sakura-ai status
~/sakura-ai ask '本网站作者是谁？'
~/sakura-ai ask '背影的作者是谁？'
~/sakura-ai ask 'RAG 是什么？'
~/sakura-ai ask '本站最新文章'
~/sakura-ai ask 'Spring Boot 最新版本'
~/sakura-ai refresh
~/sakura-ai off
~/sakura-ai on
```

在 GCP 直接用 `sakura-ai` 代替 `~/sakura-ai`。管理命令使用 root。用 `sakura-ai ask --lang en 'What is RAG?'` 测试英文。若不希望命令行历史里出现问题，运行 `sakura-ai ask` 后从标准输入读入一行。

## GCP 本地服务与限制

- `sakura-search.target` 管理 `sakura-answer.service` 和 `sakura-index.timer`。关闭时停止检索和订阅更新，保留已有索引。云端开关独立。
- 只读检索服务监听 127.0.0.1 的 18087 端口。GET /health 检查索引，POST /ask 返回可核实的署名、版本或链接，POST /context 返回最多六段公开候选材料。只允许本机访问。
- 约每 5 分钟检查中英文 reader-index 以及 OpenAI、Hugging Face、Spring 博客、Spring AI 和 Spring Boot 发布订阅。每个订阅保留至多 80 条。每种语言每轮最多补抓 5 篇新增或标题、发布日期、署名有变的文章。纯正文变动不一定会触发同步。失败保留上次成功的数据。需要全量重建时，用最新站点构建种子，在停机状态备份旧索引目录，再以空状态目录重启。
- 原文检索使用标题和正文前约 2400 个字符，英文词和中文双字切分，用 SQLite FTS5 排序。默认在当前语言站内及有限订阅中查找。询问“本站最新文章”只看站内。询问“最新”时只使用最近半小时同步过、发布日期在近 90 天的材料，日期按 UTC 处理。
- 资料问答附原文，站点介绍使用公开的关于页，作品署名与版本优先读取对应记录。翻译、写作、代码任务及未命中资料的普通知识问题可直接由模型回答，界面标注通用回答。站内专属问题和时效性问题缺少依据时会提示无法核实。没有任意网址抓取、执行命令或访问账号的功能。
- 网站独立提问框支持 2 到 1000 个字符，多行输入不会加入网址。普通搜索框保留原有的分享链接和长度限制。通用回答可能产生错误，代码只作为文本展示。
- 检索并发上限为 4，每个账号每分钟每个接口最多 5 次。服务不写问题日志，不保存聊天历史。命令行历史记录由本机 shell 管理。

## 迁移到另一台 Debian 13 x86-64 机器

使用当前提交的 backend/search 目录和可选的公开文章种子。请勿使用旧版模型安装包。

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates python3
sudo sh backend/search/install.sh
sudo sakura-ai on
sakura-ai ask '背影的作者是谁？'
```

检查 `systemctl list-timers sakura-index.timer` 与 `journalctl -u sakura-index -n 20`。无需推理程序或模型权重。

## 网站接入与开关

先在 GCP 部署同一版本的 `backend/community/server.py` 和 `backend/search/answer.py`，再由 GitHub 触发 Cloudflare Workers Builds。保留 `COMMUNITY_BACKEND` 私有连接和 `COMMUNITY_PROXY_KEY`。更换主机时更新私有连接。Worker 通过社区服务校验会话并调用私有 `/assistant/context`，浏览器不能直接读取。默认构建在 `sakura-data` 下生成公开文章摘录，供 Worker 在站内检索缺失时使用。外部访问该目录返回 404。时效类问题依赖订阅更新。

登录站长账号后，在 [Sakura 管理中心](https://objectnotfound.top/zh/admin/#staff-sakura) 查看通道、今日用量和最近一次延迟。选择首选服务并保存，更改会对全站生效。选择“仅检索”可停用所有云端推理和上传工具，选择“关闭 Sakura”会关闭网站问答和审核辅助。也可以用 Worker 的 `SEARCH_AI=off` 强制关闭。恢复时移除该设置，再选“自动路由”。`sakura-ai off` 只关 GCP 本地检索和订阅，云端仍可用站内摘录。整台 GCP 关机将影响社区登录和授权校验，网站助手随之不可用，普通目录搜索独立运行。

只有完成账号设置且有邀请身份、受委派的管理员和站长可使用。普通注册用户看不到入口。站长可在用户列表补发邀请。首页输入至少两个字符并点击“问 Sakura”才调用问答，后台测试同样计入额度。系统会尝试遮盖邮箱、常见密钥和长数字，但请勿输入隐私信息。管理员可针对公开评论获取审核建议或草稿，系统只用 Cloudflare 处理这类任务，不会自动发出回复或执行审核操作。

## 天气与时间

天气和模型直连请求均禁用自动重定向。兼容日期早于 2026-12-22 时，保留 Wrangler 的 [`fetch_redirect_error` 开关](https://developers.cloudflare.com/workers/configuration/compatibility-flags/)。缺少该开关时，Workers 会在发出请求前拒绝 `redirect: "error"`，Node 测试仍可能通过。调整部署配置时应在 workerd 中复测“深圳天气怎么样？”和模型直连请求。城市查询与天气预报只缓存成功结果，分别缓存 24 小时和 10 分钟。

网站可直接查询城市天气，例如“深圳今天天气怎么样”“明天北京会下雨吗”或 “Weather in Tokyo today”。未给城市会提示补全问题，不读取 GPS 或 IP 定位。站内工具通过 Worker 访问固定的 [Open-Meteo 城市查询](https://open-meteo.com/en/docs/geocoding-api)和[天气预报](https://open-meteo.com/en/docs)，按最匹配的城市展示地点和当地日期，支持今天至后天。天气数据为模型估计，天气与站点信息计入用户提问次数，不消耗推理预留。仅检索模式限制的是模型推理，天气仍需联网。GCP 的命令行问答服务维持仅本机网络权限。天气免费接口适用于[无广告、无订阅的非商业站点](https://open-meteo.com/en/terms)，若增加广告或开始商业运营，请先调整天气服务。

## 云端通道

默认使用快速规则判断明确问题。意图模糊时，Worker 遮盖常见敏感信息，最多发送 240 个字符给 Qwen3-8B，按单字母结果选择六类公开任务。分类不能触发工具、改变权限或指定模型。超时或格式异常时使用规则。分类、资料排序、媒体处理和回答合计最多尝试两次云端推理。

“快速规则”跳过模型分类。两种自动模式均保留按任务设置的优先模型。原有 local 设置保留为“仅检索”，对应任务不调用生成服务，审核和回复建议停用。存在任何此类偏好时跳过云端分类。全站指定模型时暂时覆盖分工偏好。若希望停用所有云模型和上传工具，请选择全站“仅检索”。

### 文件与检索工具

受邀读者和管理员可在独立提问框选择一个不超过 2 MiB 的 JPG、PNG、MP3 或 WAV 并主动发送。文件只经 Worker 转交硅基流动，文件名不外发，站内不保存。文件中可能有隐私或元数据，请先自行处理。

| 操作 | 硅基流动模型 |
| --- | --- |
| 图片转文字、表格或公式 | PaddleOCR-VL-1.5，失败后尝试 Qwen3.5-4B |
| 看图提问 | Qwen3.5-4B |
| 语音转写 | SenseVoiceSmall，要求整理转写时优先 XingChenGSR-V1.0，后者于北京时间 2026-12-25 零点禁用 |
| 明确要求画一张图 | Kolors，每次一张，链接约一小时有效 |
| 中文或英文相似文章 | bge-large-zh-v1.5 或 bge-large-en-v1.5 |
| 中英混合查询 | bge-m3 |
| 其他资料匹配 | bge-reranker-v2-m3 |

先从索引选取最多六个候选，再按需使用一个排序模型挑出前三条。只排序已有的匹配，不做全库向量化。时效查询保持时间顺序。排序不可用时沿用原顺序。未启用限免、限时折扣和 Pro 型号。价格可能变化，请对照[价格表](https://www.siliconflow.cn/pricing)和[公告](https://docs.siliconflow.cn/docs/release-notes/overview)复核，必要时撤下运行时密钥。

| 任务 | 默认首选 | 第二顺位 |
| --- | --- | --- |
| 日常问答 | 硅基流动 Qwen3-8B | Cloudflare GLM |
| 翻译 | 硅基流动 Qwen2.5-7B-Instruct | Cloudflare Gemma |
| 写作润色 | 硅基流动 GLM-4-9B-0414 | Cloudflare Gemma |
| 编程排错 | 硅基流动 DeepSeek-R1-0528-Qwen3-8B | 智谱 GLM |
| 分析推理 | 硅基流动 GLM-Z1-9B-0414 | Z.ai GLM |
| 资料检索 | 硅基流动 Qwen3.5-4B | Cloudflare GLM |
| 评论审核 | Cloudflare GLM | Cloudflare Gemma |
| 回复草稿 | Cloudflare Gemma | Cloudflare GLM |

明确的翻译指令、本站或实时资料查询、审核和回复走固定任务。短事实问题命中文章后按资料检索处理。明确要求站内或时效信息时，找不到资料就交回本地检索。时间、作者、天气等工具仍直接回答。后台标签为推荐用途，混合任务可能分错类。单题只按顺序调用模型。切换设置不清空用量，跨日不重置已保存的偏好。

后台箭头显示当前请求地区预计会用的前两个可选通道。未配置、地区不适用、额度用尽或冷却中的通道会跳过。并发请求可能改变可用额度，以发送时的原子预留为准。每次最多尝试两次云端调用，失败后尝试本地服务或展示原文。云端请求失败后该通道暂停 120 秒。下表为本站自行设定的调用上限，供应商的实际可用额度可能更低。

硅基流动各模型共用一个运行时密钥。各模型分别记录最近 60 秒的请求时间与预留 token 数，跨越北京时间 08:00 时保留仍在窗口内的记录。一次请求按消息 JSON 的 UTF-8 字节数、256 个模板 token、最大输出量以及推理预留量保守估算。额度不足时跳过该模型，超时不退还预留。限流以发送时的原子检查为准。面板的“今日尝试”用于排障，绘图另有滚动 24 小时限制。参见[硅基流动限流规则](https://docs.siliconflow.cn/docs/userguide/faqs/rate-limit-and-upgradation)。

Qwen3-8B 和 Qwen3.5-4B 使用非思考模式。GLM-Z1 和 DeepSeek-R1 的思考预算为 1024 tokens，输出上限参数为 2048，单次最多等待 18 秒。只显示完整的最终答案，推理字段、空答案和截断输出不会交给读者。其余通道使用原有的 512 tokens 和 9.5 秒上限。

| 服务 | Worker 设置 | 本站限额 |
| --- | --- | ---: |
| Cloudflare Workers AI 的 GLM-4.7-Flash 和 Gemma 4 26B | 仓库内的 `AI` 绑定 | 每日共 90 次 |
| Z.ai 国际站 GLM-4.7-Flash | `SAKURA_ZAI_FREE_KEY` | 每日 30 次 |
| 智谱国内站 GLM-4.7-Flash | `SAKURA_ZHIPU_FREE_KEY` | 每日 30 次 |
| 硅基流动 | 仅需 `SAKURA_SILICONFLOW_KEY` | 各模型每 60 秒 15 次、预留 48,000 tokens。绘图另限每分钟 2 张、滚动 24 小时 400 张 |
| Google Gemini 3.1 Flash-Lite | `SAKURA_GEMINI_KEY` 和 `SAKURA_GEMINI_FREE=1` | 每日 5 次 |

在 [Cloudflare 控制台](https://dash.cloudflare.com/) 的 Workers & Pages → sakura-site → Settings → Variables and Secrets 中把可选设置保存为 Secret 并部署。不要把密钥提交到版本库。移除对应密钥即可禁用外部通道。Z.ai 使用[国际站独立密钥](https://z.ai/manage-apikey/apikey-list)，只请求 [GLM-4.7-Flash](https://docs.z.ai/guides/overview/pricing)。智谱国内站使用[模型标准 API 密钥](https://bigmodel.cn/usercenter/proj-mgmt/apikeys)，单独设置 `SAKURA_ZHIPU_FREE_KEY` 即可。旧配置 `SAKURA_ZHIPU_KEY` 配合 `SAKURA_ZHIPU_FREE=1` 仍然有效。两种配置同时存在时优先使用新密钥，显式设置 `SAKURA_ZHIPU_FREE=0` 可停用两者。智谱和硅基流动需确认账号、模型和地区的当前免费资格。硅基流动只接受 `workers/sakura-models.js` 中 `siliconModels` 和 `tools` 中的完整 ID。上线前在价格页逐个核对输入、输出、缓存等实际计价项和活动时间，排除 Pro、限免和限时折扣型号。模型目录中的默认价格字段可能为零，仍需检查实际计价项。旧型号变量已忽略。网站默认通道不实时同步[硅基流动价格](https://www.siliconflow.cn/pricing)，如免费资格发生变化，应移除密钥或调整清单。Google 只建议使用独立、未开通计费且符合[使用条款](https://ai.google.dev/gemini-api/terms)的项目。站点只为来自美国、日本、韩国、台湾和新加坡的请求开放该备选项，实际还要符合[服务地区](https://ai.google.dev/gemini-api/docs/available-regions)及用户条件。

`SAKURA_BUDGET` 绑定到全站共享的 SQLite Durable Object，按 UTC 零点（北京时间 08:00）重置每日计数。所有请求均受每个账号每分钟 5 次、全站每分钟 15 次的保护。仅使用硅基流动时不扣每日提问额度。使用其他服务、天气或本地检索回退时，每个问题最多扣一次日额度，站长每日 60 次，其他授权账号每日 20 次，全站每日 400 次。日额度用尽后仍可使用硅基流动。云端发送前扣减次数，失败和超时不退回。计数器只保存全站设置、分工偏好、账号摘要和用量统计。每次普通文本问答的消息 JSON 最多 5400 个 UTF-8 字节。Cloudflare 每次按 80 Neurons 预留，每天合计最多预留 7200。预留值是估算，无法读取同一账号其他项目的用量。以 [Cloudflare 价格和实际账单](https://developers.cloudflare.com/workers-ai/platform/pricing/) 为准。如需杜绝云端推理费用，选择“仅检索”。

### 如何核对密钥与直连

在生产 Worker 的 Settings → Variables and Secrets 设置运行时密钥。Build 下的变量只影响构建过程。超管面板会显示当前 Worker 版本 ID 前八位，可与 Deployments 的活动版本比对。密钥状态只表示已读取配置，不代表通过鉴权。当前版本无法读取密钥时，先确认 Worker 名称、生产环境和已部署的版本。密钥值不会显示在面板、日志和模型输入中。健康检查会向私有社区服务报告 Cloudflare、Z.ai、智谱和硅基流动通道的配置状态。状态变化时 GCP 系统日志仅记录这四个开关，1 表示运行时配置已就绪，不能据此推断服务商鉴权成功。公开健康检查只返回服务是否正常。

无需切换全站首选服务。在“测试通道”选择要核验的模型，输入“把你好翻译成英文”并提交。指定模型失败时不会改用其他模型。HTTP 401 或 403 表示需要核对身份或访问权限，HTTP 429 可能是上游频率或额度限制。测试遵循每日额度、冷却时间和站点开关。选择“按当前设置”可验证正常的自动回退和天气查询。可分别试“你好，推荐一顿晚饭”“把你好翻译成英文”“Java 里的空指针异常怎么排查？”和“比较两种部署方案的利弊”。测试结果会显示Qwen 分流、固定任务、快速规则、手动指定或回退状态及实际回答通道。

## 个人 API Key（默认关闭）

此功能由 Worker 运行时变量 `SAKURA_PERSONAL_KEYS=1` 控制。未设置或移除时，入口隐藏，个人请求被拒绝。需要已有的 `SAKURA_BUDGET` 绑定、有效的社区会话，以及邀请用户或有权限的管理员身份。全局关闭和仅检索设置仍优先。请勿将用户的个人 Key 写入 Worker 环境变量。

1. 在首页点“问 Sakura”，展开“模型与个人 Key”。选择“我的硅基流动”或“我的 DeepSeek 官方账号”，在当前提问框填写自己为这个用途创建的专用 Key。收起提问框、切换调用账号、刷新、退出或手动清除都会清空输入。搜索栏、审核与回复建议、服务测试和每日价格检查继续使用网站原有设置。
2. 硅基流动默认走免费自动路由，按任务在现有审核清单中选择模型和工具。个人请求只允许[官方价目表](https://www.siliconflow.cn/pricing)里所有计费项均为零且通过状态检查的型号。公开价格结果最多缓存 3 分钟。无法核价时停止调用。公开价格有更新延迟，不能代表个人资格与可用余额，建议在服务商侧限制 Key 的可用模型、消费上限与有效期。
3. 付费仅支持单次文字问答，需勾选并指定厂商模型。硅基流动仅列出白名单中可确认单一人民币费率的聊天模型，确认时重新核价。[DeepSeek 官方接口](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)展示带日期的高峰参考价，需在启用前复核并维护 `workers/sakura-personal.js` 中的单价。实际费用由 Key 所属账号与厂商结算。用户确认前不调用付费模型，能直接回答的时间、天气等问题不调用付费模型。
4. 付费确认有效期为两分钟，每位成员只能有一张有效凭证。服务端将凭证与会话、用户、Key、模型、价格、问题、实际提示词及输出上限绑定。重放、过期、提问或引用资料变更会中止付费请求。付费模型只发送一次，超时仍可能计费，重试前先看厂商账单。个人请求不使用网站或其他用户的密钥兜底。

Worker 通过 HTTPS 处理 Authorization 请求头，不记录、持久化或向 GCP 转发用户 Key。GCP 可收到资料检索问题。不要开启包含请求头或完整请求的调试日志。个人模型的调用计数和冷却按成员隔离，站点每分钟的流量保护仍生效。Durable Object 只保存限流状态、短期凭证与不可逆校验摘要。任何后台都不提供查看个人 Key 或个人模型选择的接口。

可用 `node --test tests/sakura-personal.test.mjs` 运行模拟调用测试。浏览器测试见 `tests/reading_interface.py`，覆盖两种语言、免费直发、付费取消与确认、关闭时清除凭证。

## 私有索引种子

在站点仓库中重新制作私有种子时运行以下命令。不要把带种子的构建目录用于发布。

```bash
SAKURA_SEED=1 npm run build
python3 -m unittest discover -s backend/search
```

站点种子位于 `dist/search-corpus`。

## 硅基流动免费模型日报

站长在 Sakura 管理中心可以查看上次核对时间、零价候选、限免条目、变化、已接入型号风险和近期官方公告。GCP 一栏描述的是 SQLite FTS5 站内检索与订阅，即使没有本地模型也可以在线。任务识别和每日计划都由 Cloudflare Worker 负责。

Worker 每天北京时间 08:15 执行一次，对应 UTC 的 `15 0 * * *`。首次打开站长面板时如果尚无记录，后台也会启动第一次核对，稍后点“刷新状态”。同一北京时间日期由 Durable Object 先登记，当天不会重复调用。只抓取[公开价格表](https://www.siliconflow.cn/pricing)和[更新公告](https://docs.siliconflow.cn/docs/release-notes/overview)。逐一核对计价项，限免、限时优惠、缺项和不支持的类型单独处理。每天最多额外调用一次 Qwen3-8B 归纳公开信息，沿用模型的滚动预算，不传会员资料或问题。

“仅检索”、关闭 Sakura、未配置硅基流动、模型不再符合零价条件、额度不足等情况下，仅处理公开数据。价格页不可用时展示失败状态和上次成功结果，不用旧数据冒充今天。公告解析失败时保留价格结果。网站日报只提示变化，站长在修改允许名单前应复核原始来源及使用资格。供应商计价、实际额度和价格页结构都有可能变化。

验证时可以运行 `node --test tests/sakura-daily.test.mjs`。在 Cloudflare 的定时触发器记录查看 scheduled 的执行状态，Cron 配置变更有传播时间，参见[官方说明](https://developers.cloudflare.com/workers/configuration/cron-triggers/)。
