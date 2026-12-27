# 社区与检索服务升级和资源监控

两个 Python 服务独立运行。Cloudflare 的站点构建不会更新这两个服务。此次更新沿用原有数据库、FTS5 索引、端口、密钥、账号和资源上限。无需重建索引或启用已关闭的服务。

## 升级现有实例

先在仓库根目录运行 `python3 -m unittest discover -s backend/community` 和 `python3 -m unittest discover -s backend/search`。部署前确认主机上的服务文件、依赖和本地改动，保留原脚本与 unit 副本，并按现有流程备份 SQLite。账户环境文件、私钥、数据目录及索引定时器留在原处。

以下命令供 Debian 上已有的标准目录布局使用。在同一版本的仓库根目录执行。新版本的两个入口都依赖共享模块中的 `ReadSlots`。升级时先安装共享模块，再安装入口。回退时先恢复入口，再恢复模块，避免旧模块和新入口混用。确认两个服务的文件都齐备再重启。

```sh
sudo install -m 0644 backend/sakura_metrics.py backend/community/server.py /opt/sakura-community/
sudo install -m 0644 backend/sakura_metrics.py backend/search/answer.py backend/search/retrieve.py /opt/sakura-search/
sudo install -m 0644 backend/community/sakura-community.service backend/search/sakura-answer.service /etc/systemd/system/
sudo systemd-analyze verify sakura-community.service sakura-answer.service
sudo systemctl daemon-reload
sudo systemctl try-restart sakura-answer.service sakura-community.service
systemctl show sakura-answer sakura-community -p ActiveState -p SubState -p NRestarts -p MemoryCurrent
```

保留升级前的启停状态。若任一已运行服务启动失败、健康检查失败或持续返回错误，恢复其旧脚本和 unit，重新加载 systemd 并启动原本运行的服务。数据库不需降级。

## 发布后验证

- 社区通过原有受信代理检查 `GET /health` 和 `GET /topics`，确认没有凭据的请求仍返回 403。使用测试管理员账号核对两页 `/moderation` 和 `/moderation?reports=1`，检查排序、游标、原因及修订号。撤审和并发举报用临时库测试。
- 检索服务已开启时，在主机本地用 `curl -fsS http://127.0.0.1:18087/health` 确认 `available`。使用已有测试账号核对站内署名、双语资料与最新消息，过期订阅不应出现在最新消息里。
- 服务启动约一分钟后查看一次聚合。检查 `oom_kill`、`memory_warning`、`events` 和路由计数，检查 systemd 是否出现 OOM 或重启。若服务被 OOM 终止，进程可能来不及输出该分钟摘要。

```sh
journalctl -u sakura-community -u sakura-answer --since '3 min ago' -o cat -g sakura_resources
systemctl show sakura-community sakura-answer -p Result -p NRestarts -p MemoryMax -p CPUUsageNSec
```

## 怎样读一分钟聚合

`sakura_resources` 每个服务每分钟输出一条 JSON 到标准错误，由 systemd 收集。只记录预定义路由和数值。帖子路径统一为 `/posts`，其余未识别的请求归为 `other`。不记录查询参数、请求体、帖子标识、用户、访客、凭据、SQL 或响应正文。所有 HTTP 响应继续使用 `no-store`。

| 字段 | 口径 |
| --- | --- |
| `rss_p95_bytes` / `cgroup_p95_bytes` | 每秒左右采样一次，分别来自进程 VmRSS 和服务 cgroup v2 的 memory.current。后者还含页缓存。两者任一达到预警值，`memory_warning` 就为 true。社区预警 128 MiB、硬上限 160 MiB，检索预警 307 MiB、硬上限 384 MiB。 |
| `cpu_us` / `cpu_source` / `oom_kill` | 本分钟 cgroup CPU 微秒和 OOM 终止次数增量。找不到 cgroup 时仅回退进程 CPU。不可读的指标返回 null，不能据此认定为零。 |
| `routes` | 各路由的请求数 `count`、累计请求用时 `elapsed_us` 与线程 CPU `cpu_us`。内存由服务共享，按整个服务统计。 |
| `queue_us` / `busy` | 应用并发槽的累计等待微秒与超时次数。公开话题、帖子读取最多 12 槽，等待 20 毫秒。社区问答网关 2 槽，已授权 POST 最多等 600 毫秒，GET 最多等 20 毫秒。排队超时返回 `busy`，连接失败返回不可用。转发时从 POST 2 秒、GET 1 秒的套接字超时中扣除等待用时。检索服务 2 槽，等待预算 600 毫秒。问答网关和检索服务按入队顺序交接空位，响应写入前释放槽。不自动重试写操作。 |
| `lock_us` / `locked` | SQLite 获取写锁的 `BEGIN IMMEDIATE` 用时及执行失败时报忙或锁冲突的语句用时，单位微秒。`locked` 仅统计冲突失败次数。成功读查询内部的短暂等待无法由 Python sqlite3 单独计量。 |
| `events` | 两个服务都将 HTTP 工作线程限制为 16。监听队列参数为 32，接收循环最多等 150 毫秒取得线程名额。连接在请求头解析前被拒绝时计入 `connections_rejected`，无法归属路由。另统计检索账号限频 `rate_limited` 和未处理的请求异常 `handler_errors`。 |

计数器中未出现的键表示该分钟没有发生对应事件。出现内存预警、非零 OOM 或连续拥塞时，先对照同一分钟的查询量、锁等待、CPU 和连接拒绝数定位，再评估资源上限。
