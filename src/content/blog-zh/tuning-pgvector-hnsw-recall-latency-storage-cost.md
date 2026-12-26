---
title: "pgvector HNSW 调优：召回率、延迟与存储成本"
description: "固定一组查询，测量 pgvector HNSW 的召回、延迟和存储占用，再估算每月模型调用费用。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
tags: ["PostgreSQL", "pgvector", "HNSW", "RAG", "性能"]
featured: false
draft: false
---
客服在手册里查停服步骤。调完索引，查询快了几十毫秒，写着“停服前先备份”的那段却从前十条里消失了。怎么查出是哪一步漏了它？

用同一批问题、同一版手册和同一套筛选条件。第一遍让数据库把符合条件的段落逐一比过，记下距离最近的十个编号。第二遍让它沿着 HNSW 索引查。这个索引把向量连成一张图，查询时沿着连接找近邻，省去许多比较，也可能漏掉某一段。两份名单放在一起，才知道省下的时间换走了什么。

本文示例使用 PostgreSQL 16 和余弦距离向量列。请按服务实际表名、向量维度和过滤条件调整。先确认安装的扩展版本，因为 pgvector 1.0 调整了 HNSW iterative scan 的默认行为。

```sql
SELECT extversion
FROM pg_extension
WHERE extname = 'vector';
```

配套 RAG 示例为每段文字存 1,536 个数。这一串数就是它的向量。练习先只用三个数，直接写进 SQL，不需要接模型。

## 没有业务表，先造 4,000 行练手

准备一个只供练习的空数据库，确认服务器已安装 pgvector。若上面的查询没有返回版本号，先在练习库执行 `CREATE EXTENSION IF NOT EXISTS vector;`，再查一次。下文的 `strict_order` 需要支持迭代扫描的版本。

第一个数用编号除以 10000，后两个固定为 0.2 和 0.3。编号正好是 7 的倍数就分给 B 店，剩下的分给 A 店。

```sql
CREATE TABLE document_chunk (
  id integer PRIMARY KEY, tenant_id text NOT NULL, embedding vector(3) NOT NULL
);
INSERT INTO document_chunk
SELECT i, CASE WHEN i % 7 = 0 THEN 'tenant-b' ELSE 'tenant-a' END,
       ARRAY[i / 10000.0, 0.2, 0.3]::vector
FROM generate_series(1, 4000) AS g(i);
ANALYZE document_chunk;
```

先猜两个编号。1000 的向量与查询向量相同，属于 A 店。1001 只差一点，却属于 B 店。跑完下面两次查询，在两份结果里找 1000，检查 1001 有没有混进来。建索引的 `CREATE INDEX CONCURRENTLY` 要单独提交，若客户端自动开事务，先切到自动提交模式。

在本地 PGlite 的 PostgreSQL 19.0、pgvector 1.0.0 上，这组数据先走顺序扫描，建索引后走 HNSW，前十个 ID 的交集是 10 个，次序有差异。这个小例子用来检查流程。若第二次仍走顺序扫描，就还没测到 HNSW。

## 建立精确检索基线

先看 `WHERE`，只挑 A 店的记录。`<=>` 算余弦距离，越小越靠前。`LIMIT 10` 留下前十条。确认执行计划里有顺序扫描 `Seq Scan`，把这份精确结果留着给下一轮打分。换成业务数据时，每道题都要带上实际的租户和其他筛选条件。

```sql
BEGIN;
SET LOCAL enable_indexscan = off;
SET LOCAL enable_indexonlyscan = off;

EXPLAIN (ANALYZE, BUFFERS)
SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;

SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;
COMMIT;
```

示例向量只写了三个分量。连接配套的 1,536 维表时，把精确检索和下文近似检索中的四处向量都换成同一条完整的非零查询向量。每段 SQL 中的执行计划和取回 ID 的查询各用一次。`EXPLAIN ANALYZE` 执行查询并显示计划，不会把匹配的 ID 交给客户端。为此，第二条 `SELECT` 在 `COMMIT` 前沿用本次的 `SET LOCAL` 设置，返回实际 ID。先检查计划没有走 HNSW，再保存这些 ID。请在固定的语料快照上比较两条路径，另用普通查询测延迟。

## 创建 HNSW 并逐项调参

等这批数据全部写完再建索引。`m` 管图上的连接数，`ef_construction` 管建图时考察的候选列表大小。多留连接要多占空间，多考察候选得多花建图时间。两项都可能改善召回，也会影响后续写入。

注意语句里的 `IF NOT EXISTS`。练习库中已有同名索引时，改了参数再执行这条命令，旧索引仍在。要比两组建图参数，在两份数据相同、还没有这个索引的练习库里分别建一次，记下各自的建图时间。

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS document_chunk_embedding_hnsw
ON document_chunk USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

查询向量、A 店条件和前十条的限制都不动。这一次 `ef_search` 设为 80，它管查询时考察的候选列表。比如找到了 1001，按店铺过滤后还得去掉它。迭代扫描（iterative scan）允许继续往下找，`strict_order` 保持按距离排序。

```sql
BEGIN;
SET LOCAL hnsw.ef_search = 80;
SET LOCAL hnsw.iterative_scan = strict_order;

EXPLAIN (ANALYZE, BUFFERS, SETTINGS)
SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;

SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;
COMMIT;
```

在第二份执行计划里找 `document_chunk_embedding_hnsw`。两次都走表扫描，哪怕编号一模一样，也还没测到新索引。拿到两个列表以后，把精确名单上也出现在近似名单里的编号圈起来。

圈中的个数除以精确名单的长度，就是这道题的 Recall@10。精确检索找到十条，近似检索十条都找回，即便次序有变，也得满分。过滤后若只有 8 条合格，找回 6 条就记 6/8。精确名单为空的题单独计数，跳过这次除法。若第十名有并列，先约定怎么算分。

某家店的记录占比很低时，过滤完可能凑不满十条。记下这家店占全部记录的比例、实际返回条数、计划里的共享缓冲区命中数和扩展版本，迭代扫描也要和线上设置一致。

换一档 `ef_search`，把整组问题重跑一次。把普通查询的耗时从短到长排好，除了看排在中间的 p50，也看约 95% 的查询能在多久内完成（p95）。找回的段落太少，或读写仍太慢，再评估值不值得改建图参数重建索引。

## 测量磁盘和请求开销

这三列分别量主表数据、这张表的所有索引和整张表连同关联存储的总占用。练习表有主键，所以 `index_size` 里还有主键索引。若想单看刚建的 HNSW，另查 `SELECT pg_size_pretty(pg_relation_size('document_chunk_embedding_hnsw'));`。

```sql
SELECT
  pg_size_pretty(pg_relation_size('document_chunk')) AS table_size,
  pg_size_pretty(pg_indexes_size('document_chunk')) AS index_size,
  pg_size_pretty(pg_total_relation_size('document_chunk')) AS total_size;
```

托管数据库成本还要计入实例计算资源、存储、备份和网络传输，并使用服务商当前价格。记录入库时的 embedding token，以及查询时聊天模型的输入/输出 token。月度估算可以按以下项目整理：

```text
database compute
+ allocated storage in GB × current storage price
+ backup storage and network transfer
+ new document tokens × embedding price
+ query input/output tokens × chat model prices
```

单精度 `vector(d)` 的向量载荷约为每行 `4 × d` 字节，尚未计入行头、metadata、TOAST 行为和索引开销。实际 schema 的存储数值应以数据库测量结果为准。HNSW 索引还会占用磁盘和内存；只有当召回测试确认降精度仍符合质量目标后，再评估 `halfvec` 或量化。

## 保留可比较的基准记录

记录扩展版本、PostgreSQL 版本、语料快照、embedding 模型、问题集、过滤条件、`ef_search`、索引构建时长、索引体积、Recall@k、p95 延迟和 token 总量。语料或模型变化后，这份记录可以提供相同的比较目标。

pgvector 1.0.0 于 2026-12-08 发布，默认启用 HNSW iterative scan，并调整 IVFFlat 默认 probe 数量。该版本停止支持 PostgreSQL 13 和 14。升级前查看 [1.0.0 升级说明](https://github.com/pgvector/pgvector/blob/v1.0.0/CHANGELOG.md)，并确认 PostgreSQL 版本符合要求。

给前面那条得了 6/8 的查询再添一列，写下人工确认能回答问题的段落 ID。假如停服步骤就在漏掉的两条里，这道题仍然缺证据。若精确检索也没找到那段话，即使两份名单完全重合，也得回头查资料和过滤条件。

给客服看的记录里再补一个时刻，回答什么时候出现在屏幕上。上面那份 p95 只计到了数据库交回结果。

## 参考资料

- [pgvector 1.0.0 README：索引与性能](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md)
- [PostgreSQL：EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [Spring AI RAG 评估](/zh/blog/evaluate-rag-retrieval-and-answers/)
- [Spring AI 与 pgvector RAG 示例](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [可运行的示例项目](/zh/projects/)

## 读后有感

要是半夜轮到我值班，搜停服步骤，头一条教我先做准备，下一条已经在教怎么开机了。中间那两段没找着。6/8 这笔账我认，停服的按钮能不能晚点再按？

## 思考

假设 `ef_search` 从 40 调到 80，停服步骤找回来了，数据库查询 p95 却从 80 毫秒涨到 130 毫秒。上限是 100 毫秒。下一轮只许改这一个参数，挑个中间值。新记录上得同时看见什么，你才肯保留它？
