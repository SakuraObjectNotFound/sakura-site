# Sakura 私有资料问答

## 在工作机使用

如已在工作机配置 `~/sakura-ai` 快捷命令，可以通过 Tailscale SSH 在 GCP 执行以下操作。切换开关会改变开机自启状态。首次开启要等待模型及索引就绪。

```bash
~/sakura-ai status
~/sakura-ai ask '本网站作者是谁？'
~/sakura-ai ask '把你好世界翻译成英文'
~/sakura-ai ask 'RAG 是什么？'
~/sakura-ai ask '本站最新文章'
~/sakura-ai ask 'Spring Boot 最新版本'
~/sakura-ai refresh
~/sakura-ai off
~/sakura-ai on
```

在 GCP 直接用 `sakura-ai` 代替 `~/sakura-ai`。管理命令使用 root。用 `sakura-ai ask --lang en 'What is RAG?'` 测试英文。若不希望命令行历史里出现问题，运行 `sakura-ai ask` 后从标准输入读入一行。

## GCP 本地服务与限制

- `sakura-search.target` 管理 `sakura-model.service`、`sakura-answer.service` 和 `sakura-index.timer`。关闭时停止模型、问答和索引任务，保留模型文件及索引。仅关闭模型不会停止原有社区等业务，也不会停止云主机计费。
- llama.cpp 和 Gemma 4 E2B IT Q4_K_M 使用 CPU，推理监听 127.0.0.1 的 18086 端口，问答监听 18087。后者提供 GET /health、POST /ask、只返回任务类别的 POST /route 和仅返回检索材料的 POST /context。两个端口仅供本机调用，不要把推理端口映射到公网。
- 约每 5 分钟检查中英文 reader-index 以及 OpenAI、Hugging Face、Spring 博客、Spring AI 和 Spring Boot 发布订阅。每个订阅保留至多 80 条。每种语言每轮最多补抓 5 篇新增或标题、发布日期、署名有变的文章。纯正文变动不一定会触发同步。失败保留上次成功的数据。需要全量重建时，用最新站点构建种子，在停机状态备份旧索引目录，再以空状态目录重启。
- 原文检索使用标题和正文前约 2400 个字符，英文词和中文双字切分，用 SQLite FTS5 排序。默认在当前语言站内及有限订阅中查找。询问“本站最新文章”只看站内。询问“最新”时只使用最近半小时同步过、发布日期在近 90 天的材料，日期按 UTC 处理。
- 资料问答附原文，站点介绍使用公开的关于页，作品署名与版本优先读取对应记录。翻译、写作、代码任务及未命中资料的普通知识问题可直接由模型回答，界面标注通用回答。站内专属问题和时效性问题缺少依据时会提示无法核实。没有任意网址抓取、执行命令或访问账号的功能。
- 网站独立提问框支持 2 到 1000 个字符，多行输入不会加入网址。普通搜索框保留原有的分享链接和长度限制。通用回答可能产生错误，代码只作为文本展示。
- 单并发，每个账号每分钟最多 5 次。缓存最多 128 个短答，有效期 5 分钟。问答服务不写问题日志，不保存聊天历史。命令行历史记录由本机 shell 管理。

## 迁移到另一台 Debian 13 x86-64 机器

把迁移压缩包放到新机器并校验 SHA256。压缩包包含程序、systemd 配置和公开文章种子，安装时另行下载并校验固定版本的推理程序和模型。压缩包不包含凭证、社区数据库和模型权重。

```bash
sha256sum -c sakura-ai-migration.tar.gz.sha256
mkdir -p sakura-ai-migration
tar xzf sakura-ai-migration.tar.gz -C sakura-ai-migration
cd sakura-ai-migration
sudo apt-get update
sudo apt-get install -y ca-certificates curl libgomp1 python3
sudo sh backend/search/install.sh
sudo sakura-ai on
sakura-ai ask '背影的作者是谁？'
```

检查 `systemctl list-timers sakura-index.timer` 与 `journalctl -u sakura-index -n 20`。需要离线迁移权重时，先把原主机的 `/opt/sakura-search/models` 和 `/opt/sakura-search/llama-b13171` 复制到新主机相同目录。接入新的 SSH 身份或主机名时，在工作机快捷脚本中修改目的主机。原 GCP 的社区数据、Cloudflare 隧道及其他服务需分别迁移。

## 网站接入与开关

先在 GCP 部署同一版本的 `backend/community/server.py` 和 `backend/search/answer.py`，再由 GitHub 触发 Cloudflare Workers Builds。保留 `COMMUNITY_BACKEND` 私有连接和 `COMMUNITY_PROXY_KEY`。更换主机时更新私有连接。Worker 通过社区服务校验会话并调用私有 `/assistant/context` 和 `/assistant/route`，浏览器不能直接读取。默认构建在 `sakura-data` 下生成公开文章摘录，供 Worker 在站内检索缺失时使用。外部访问该目录返回 404。时效类问题依赖订阅更新。

登录站长账号后，在 [Sakura 管理中心](https://objectnotfound.top/zh/admin/#staff-sakura) 查看通道、今日用量和最近一次延迟。选择首选服务并保存，更改会对全站生效。选择“仅本地”可停用所有云端推理，选择“关闭 Sakura”会关闭网站问答和审核辅助。也可以用 Worker 的 `SEARCH_AI=off` 强制关闭。恢复时移除该设置，再选“自动路由”。`sakura-ai off` 只关 GCP 本地检索、订阅和模型，云端仍可用站内摘录。整台 GCP 关机将影响社区登录和授权校验，网站助手随之不可用，普通目录搜索独立运行。

只有完成账号设置且有邀请身份、受委派的管理员和站长可使用。普通注册用户看不到入口。站长可在用户列表补发邀请。首页输入至少两个字符并点击“问 Sakura”才调用问答，后台测试同样计入额度。系统会尝试遮盖邮箱、常见密钥和长数字，但请勿输入隐私信息。管理员可针对公开评论获取审核建议或草稿，系统只用 Cloudflare 或 GCP 处理这类任务，不会自动发出回复或执行审核操作。

## 天气与时间

天气和模型直连请求均禁用自动重定向。兼容日期早于 2026-12-22 时，保留 Wrangler 的 [`fetch_redirect_error` 开关](https://developers.cloudflare.com/workers/configuration/compatibility-flags/)。缺少该开关时，Workers 会在发出请求前拒绝 `redirect: "error"`，Node 测试仍可能通过。调整部署配置时应在 workerd 中复测“深圳天气怎么样？”和模型直连请求。城市查询与天气预报只缓存成功结果，分别缓存 24 小时和 10 分钟。

网站可直接查询城市天气，例如“深圳今天天气怎么样”“明天北京会下雨吗”或 “Weather in Tokyo today”。未给城市会提示补全问题，不读取 GPS 或 IP 定位。站内工具通过 Worker 访问固定的 [Open-Meteo 城市查询](https://open-meteo.com/en/docs/geocoding-api)和[天气预报](https://open-meteo.com/en/docs)，按最匹配的城市展示地点和当地日期，支持今天至后天。天气数据为模型估计，天气与站点信息计入用户提问次数，不消耗推理预留。仅本地模式限制的是模型推理，天气仍需联网。GCP 的命令行问答服务维持仅本机网络权限。天气免费接口适用于[无广告、无订阅的非商业站点](https://open-meteo.com/en/terms)，若增加广告或开始商业运营，请先调整天气服务。

## 云端通道

默认“自动路由”使用 GCP 上的 Gemma 4 E2B 为普通问题分类。Worker 先遮盖常见敏感信息，取问题首尾共最多 240 个字符。模型只生成一个受限字母，不能提供模型名称、网址、用户身份或操作指令。分类结果按问题哈希在内存保留至多五分钟。分类与本地回答共享一个推理槽位，独立限流。模型忙碌、停用、超时或输出无效时自动使用 Worker 规则。单次分类等待上限 3.2 秒，不消耗云端推理额度。

“快速规则”会跳过本地分类。两种模式均可保留每类任务的偏好。默认用“自动选择”即可，选择“仅本地”则该类任务只用 GCP，即使服务离线也不会将其转给云端。系统按最终识别的类别应用偏好，敏感问题请使用全站“仅本地”。指定全站首选模型会暂时覆盖分工偏好，切回自动路由或快速规则即可恢复。以下是各任务默认的前两个候选。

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

硅基流动的六款主力共用一个运行时密钥。各模型分别记录最近 60 秒的请求时间与预留 token 数，跨越北京时间 08:00 时保留仍在窗口内的记录。一次请求按消息 JSON 的 UTF-8 字节数、256 个模板 token、最大输出量以及推理预留量保守估算。额度不足时跳过该模型，超时不退还预留。限流以发送时的原子检查为准。面板的“今日尝试”用于排障，不会触发日限。参见[硅基流动限流规则](https://docs.siliconflow.cn/docs/userguide/faqs/rate-limit-and-upgradation)。

Qwen3-8B 和 Qwen3.5-4B 使用非思考模式。GLM-Z1 和 DeepSeek-R1 的思考预算为 1024 tokens，输出上限参数为 2048，单次最多等待 18 秒。只显示完整的最终答案，推理字段、空答案和截断输出不会交给读者。其余通道使用原有的 512 tokens 和 9.5 秒上限。

| 服务 | Worker 设置 | 本站限额 |
| --- | --- | ---: |
| Cloudflare Workers AI 的 GLM-4.7-Flash 和 Gemma 4 26B | 仓库内的 `AI` 绑定 | 每日共 90 次 |
| Z.ai 国际站 GLM-4.7-Flash | `SAKURA_ZAI_FREE_KEY` | 每日 30 次 |
| 智谱国内站 GLM-4.7-Flash | `SAKURA_ZHIPU_FREE_KEY` | 每日 30 次 |
| 硅基流动 | 仅需 `SAKURA_SILICONFLOW_KEY` | 各模型每 60 秒 15 次、预留 48,000 tokens，无日限 |
| Google Gemini 3.1 Flash-Lite | `SAKURA_GEMINI_KEY` 和 `SAKURA_GEMINI_FREE=1` | 每日 5 次 |

在 [Cloudflare 控制台](https://dash.cloudflare.com/) 的 Workers & Pages → sakura-site → Settings → Variables and Secrets 中把可选设置保存为 Secret 并部署。不要把密钥提交到版本库。移除对应密钥即可禁用外部通道。Z.ai 使用[国际站独立密钥](https://z.ai/manage-apikey/apikey-list)，只请求 [GLM-4.7-Flash](https://docs.z.ai/guides/overview/pricing)。智谱国内站使用[模型标准 API 密钥](https://bigmodel.cn/usercenter/proj-mgmt/apikeys)，单独设置 `SAKURA_ZHIPU_FREE_KEY` 即可。旧配置 `SAKURA_ZHIPU_KEY` 配合 `SAKURA_ZHIPU_FREE=1` 仍然有效。两种配置同时存在时优先使用新密钥，显式设置 `SAKURA_ZHIPU_FREE=0` 可停用两者。智谱和硅基流动需确认账号、模型和地区的当前免费资格。硅基流动只接受 `workers/sakura-models.js` 中 `siliconModels` 的六个完整 ID。上线前在价格页逐个核对输入、输出、缓存等实际计价项和活动时间，排除 Pro、限免和只适用于 OCR、向量或重排的型号。模型目录中的默认价格字段可能为零，仍需检查实际计价项。旧型号变量已忽略。站点不实时同步[硅基流动价格](https://www.siliconflow.cn/pricing)，如免费资格发生变化，应移除密钥或调整清单。Google 只建议使用独立、未开通计费且符合[使用条款](https://ai.google.dev/gemini-api/terms)的项目。站点只为来自美国、日本、韩国、台湾和新加坡的请求开放该备选项，实际还要符合[服务地区](https://ai.google.dev/gemini-api/docs/available-regions)及用户条件。

`SAKURA_BUDGET` 绑定到全站共享的 SQLite Durable Object，按 UTC 零点（北京时间 08:00）重置每日计数。所有请求均受每个账号每分钟 5 次、全站每分钟 15 次的保护。仅由硅基流动回答时不扣日额度，本地路由分类也不扣。使用其他服务、工具或本地回答时，每个问题最多扣一次日额度，站长每日 60 次，其他授权账号每日 20 次，全站每日 400 次。日额度用尽后仍可使用硅基流动。云端发送前扣减次数，失败和超时不退回。计数器只保存全站设置、分工偏好、账号摘要和用量统计。每次云端请求的消息 JSON 最多 5400 个 UTF-8 字节。Cloudflare 每次按 80 Neurons 预留，每天合计最多预留 7200。预留值是估算，无法读取同一账号其他项目的用量。以 [Cloudflare 价格和实际账单](https://developers.cloudflare.com/workers-ai/platform/pricing/) 为准。如需杜绝云端推理费用，选择“仅本地”。

### 如何核对密钥与直连

在生产 Worker 的 Settings → Variables and Secrets 设置运行时密钥。Build 下的变量只影响构建过程。超管面板会显示当前 Worker 版本 ID 前八位，可与 Deployments 的活动版本比对。密钥状态只表示已读取配置，不代表通过鉴权。当前版本无法读取密钥时，先确认 Worker 名称、生产环境和已部署的版本。密钥值不会显示在面板、日志和模型输入中。健康检查会向私有社区服务报告 Cloudflare、Z.ai、智谱和硅基流动通道的配置状态。状态变化时 GCP 系统日志仅记录这四个开关，1 表示运行时配置已就绪，不能据此推断服务商鉴权成功。公开健康检查只返回服务是否正常。

无需切换全站首选服务。在“测试通道”选择要核验的模型，输入“把你好翻译成英文”并提交。指定模型失败时不会改用其他模型。HTTP 401 或 403 表示需要核对身份或访问权限，HTTP 429 可能是上游频率或额度限制。测试遵循每日额度、冷却时间和站点开关。选择“按当前设置”可验证正常的自动回退和天气查询。可分别试“你好，推荐一顿晚饭”“把你好翻译成英文”“Java 里的空指针异常怎么排查？”和“比较两种部署方案的利弊”。测试结果会显示本地 Gemma 分流、固定任务、快速规则、手动指定或回退状态及实际回答通道。

## 私有索引种子

在站点仓库中重新制作私有种子时运行以下命令。不要把带种子的构建目录用于发布。

```bash
SAKURA_SEED=1 npm run build
python3 -m unittest discover -s backend/search
```

站点种子位于 dist/search-corpus。模型及运行时来源为 [Gemma 4 官方模型](https://huggingface.co/google/gemma-4-E2B-it)、[Unsloth GGUF](https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF) 和 [llama.cpp](https://github.com/ggml-org/llama.cpp/releases/tag/b13171)。
