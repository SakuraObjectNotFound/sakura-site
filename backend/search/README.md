# Sakura 私有资料问答

## 在工作机使用

如已在工作机配置 `~/sakura-ai` 快捷命令，可以通过 Tailscale SSH 在 GCP 执行以下操作。切换开关会改变开机自启状态。首次开启要等待模型及索引就绪。

```bash
~/sakura-ai status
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
- llama.cpp 和 Gemma 4 E2B IT Q4_K_M 使用 CPU，推理监听 127.0.0.1 的 18086 端口，问答监听 18087。后者提供 GET /health、POST /ask 和仅返回检索材料的 POST /context。两个端口仅供本机调用，不要把推理端口映射到公网。
- 约每 5 分钟检查中英文 reader-index 以及 OpenAI、Hugging Face、Spring 博客、Spring AI 和 Spring Boot 发布订阅。每个订阅保留至多 80 条。每种语言每轮最多补抓 5 篇新增或标题、发布日期、署名有变的文章。纯正文变动不一定会触发同步。失败保留上次成功的数据。需要全量重建时，用最新站点构建种子，在停机状态备份旧索引目录，再以空状态目录重启。
- 原文检索使用标题和正文前约 2400 个字符，英文词和中文双字切分，用 SQLite FTS5 排序。默认在当前语言站内及有限订阅中查找。询问“本站最新文章”只看站内。询问“最新”时只使用最近半小时同步过、发布日期在近 90 天的材料，日期按 UTC 处理。
- 检索命中后用首篇材料生成短答，另附相关原文。作者、版本等可直接从记录取值。缺少证据时只显示链接或提示资料不足。短答可能误读材料，请以原文为准。没有全网实时搜索、任意网址抓取或外部付费模型调用。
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

先在 GCP 部署同一版本的 `backend/community/server.py` 和 `backend/search/answer.py`，再由 GitHub 触发 Cloudflare Workers Builds。保留 `COMMUNITY_BACKEND` 私有连接和 `COMMUNITY_PROXY_KEY`。更换主机时更新私有连接。Worker 通过社区服务校验会话并读取私有 `/assistant/context`，浏览器不能直接读取。默认构建在 `sakura-data` 下生成公开文章摘录，供 Worker 在站内检索缺失时使用。外部访问该目录返回 404。时效类问题依赖订阅更新。

登录站长账号后，在 [Sakura 管理中心](https://objectnotfound.top/zh/admin/#staff-sakura) 查看通道、今日用量和最近一次延迟。选择首选服务并保存，更改会对全站生效。选择“仅本地”可停用所有云端推理，选择“关闭 Sakura”会关闭网站问答和审核辅助。也可以用 Worker 的 `SEARCH_AI=off` 强制关闭。恢复时移除该设置，再选“自动”。`sakura-ai off` 只关 GCP 本地检索、订阅和模型，云端仍可用站内摘录。整台 GCP 关机将影响社区登录和授权校验，网站助手随之不可用，普通目录搜索独立运行。

只有完成账号设置且有邀请身份、受委派的管理员和站长可使用。普通注册用户看不到入口。站长可在用户列表补发邀请。首页输入至少两个字符并点击“问 Sakura”才调用问答，后台测试同样计入额度。系统会尝试遮盖邮箱、常见密钥和长数字，但请勿输入隐私信息。管理员可针对公开评论获取审核建议或草稿，系统只用 Cloudflare 或 GCP 处理这类任务，不会自动发出回复或执行审核操作。

## 云端通道

自动模式按下表顺序选择，未配置、地区不适用、额度用尽或冷却中的服务会跳过。指定某个云端首选项后，该通道优先，其余通道继续作为备用。每次最多尝试两次云端调用，失败后尝试本地服务或展示原文。云端请求失败后该通道暂停 120 秒。下表为本网站自行设定的每日调用上限，供应商的可用额度可能更低。

| 服务 | Worker 设置 | 每日尝试次数 |
| --- | --- | ---: |
| Cloudflare Workers AI 的 GLM-4.7-Flash 和 Gemma 4 26B | 仓库内的 `AI` 绑定 | 共 90 |
| Z.ai 国际站 GLM-4.7-Flash | `SAKURA_ZAI_FREE_KEY` | 30 |
| 智谱国内站 GLM-4.7-Flash | `SAKURA_ZHIPU_FREE_KEY` | 30 |
| 硅基流动 | `SAKURA_SILICONFLOW_KEY` 和 `SAKURA_SILICONFLOW_FREE_MODEL` | 20 |
| Google Gemini 3.1 Flash-Lite | `SAKURA_GEMINI_KEY` 和 `SAKURA_GEMINI_FREE=1` | 5 |

在 [Cloudflare 控制台](https://dash.cloudflare.com/) 的 Workers & Pages → sakura-site → Settings → Variables and Secrets 中把可选设置保存为 Secret 并部署。不要把密钥提交到版本库。移除对应密钥即可禁用外部通道。Z.ai 使用[国际站独立密钥](https://z.ai/manage-apikey/apikey-list)，只请求 [GLM-4.7-Flash](https://docs.z.ai/guides/overview/pricing)。智谱国内站使用[模型标准 API 密钥](https://bigmodel.cn/usercenter/proj-mgmt/apikeys)，单独设置 `SAKURA_ZHIPU_FREE_KEY` 即可。旧配置 `SAKURA_ZHIPU_KEY` 配合 `SAKURA_ZHIPU_FREE=1` 仍然有效。两种配置同时存在时优先使用新密钥，显式设置 `SAKURA_ZHIPU_FREE=0` 可停用两者。智谱和硅基流动需确认账号、模型和地区的当前免费资格。硅基流动只接受 `Qwen/Qwen3-8B` 或 `Qwen/Qwen2.5-7B-Instruct`，如无免费型号则不设置。Google 只建议使用独立、未开通计费且符合[使用条款](https://ai.google.dev/gemini-api/terms)的项目。站点只为来自美国、日本、韩国、台湾和新加坡的请求开放该备选项，实际还要符合[服务地区](https://ai.google.dev/gemini-api/docs/available-regions)及用户条件。

`SAKURA_BUDGET` 绑定到全站共享的 SQLite Durable Object，按 UTC 零点（北京时间 08:00）重置每日计数。每个账号每分钟 5 次，站长每天 60 次，其他授权账号每天 20 次。全站每分钟 15 次，每天 400 次。云端发送前扣减次数，失败和超时不退回。计数器只保存设置、账号摘要和用量统计。每次云端请求的消息 JSON 最多 5400 个 UTF-8 字节，最多输出 512 tokens。Cloudflare 每次按 80 Neurons 预留，每天合计最多预留 7200。预留值是估算，无法读取同一账号其他项目的用量。以 [Cloudflare 价格和实际账单](https://developers.cloudflare.com/workers-ai/platform/pricing/) 为准。如需杜绝云端推理费用，选择“仅本地”。

## 私有索引种子

在站点仓库中重新制作私有种子时运行以下命令。不要把带种子的构建目录用于发布。

```bash
SAKURA_SEED=1 npm run build
python3 -m unittest discover -s backend/search
```

站点种子位于 dist/search-corpus。模型及运行时来源为 [Gemma 4 官方模型](https://huggingface.co/google/gemma-4-E2B-it)、[Unsloth GGUF](https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF) 和 [llama.cpp](https://github.com/ggml-org/llama.cpp/releases/tag/b13171)。
