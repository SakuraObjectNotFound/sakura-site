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

## 服务与限制

- `sakura-search.target` 管理 `sakura-model.service`、`sakura-answer.service` 和 `sakura-index.timer`。关闭时停止模型、问答和索引任务，保留模型文件及索引。仅关闭模型不会停止原有社区等业务，也不会停止云主机计费。
- llama.cpp 和 Gemma 4 E2B IT Q4_K_M 使用 CPU，推理监听 127.0.0.1 的 18086 端口，问答监听 18087。后者提供 GET /health、POST /ask。两个端口仅供本机调用，不要把推理端口映射到公网。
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

## 可选的网站接入

网站接入代码在本地独立工作目录中。默认构建不输出私有种子。日后准备发布时，先把本地变更与当时的线上版本核对。将带有 /assistant 路由的 backend/community/server.py 部署到与问答服务相同的主机，再部署 Worker 和静态站点，沿用现有的 COMMUNITY_BACKEND 私有连接和 COMMUNITY_PROXY_KEY。若更换主机，需要把私有连接指向新主机的社区网关。保持两个推理相关端口仅限本机。

接入后，首页的普通目录搜索独立运行。仅拥有邀请身份或管理权限的已登录账号可见 Sakura。超管可在用户列表补发并绑定一次性邀请，后台只保存哈希。撤销补发不会撤销管理员角色。管理人员可按评论生成审核建议和回复草稿，人工确认后再操作。模型只读经后端核验的公开评论文本，超过 360 字时只分析首尾，不接收登录凭证。输入两个字符后检查可用性，仅显式点击才提交问题。如果后端关闭，入口隐藏。设置 Worker 环境变量 SEARCH_AI 为 off 可以直接隐藏并阻止请求进入 GCP。恢复时移除该变量并启动服务。整台主机关机会影响原来就在该机器的登录、社区等动态功能。

在站点仓库中重新制作私有种子时运行以下命令。不要把带种子的构建目录用于发布。

```bash
SAKURA_SEED=1 npm run build
python3 -m unittest discover -s backend/search
```

站点种子位于 dist/search-corpus。模型及运行时来源为 [Gemma 4 官方模型](https://huggingface.co/google/gemma-4-E2B-it)、[Unsloth GGUF](https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF) 和 [llama.cpp](https://github.com/ggml-org/llama.cpp/releases/tag/b13171)。
