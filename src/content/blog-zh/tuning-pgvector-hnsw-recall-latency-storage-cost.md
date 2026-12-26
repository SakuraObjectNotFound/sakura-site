---
title: "pgvector HNSW 调优：召回率、延迟与存储成本"
description: "固定一组查询，测量 pgvector HNSW 的召回、延迟和存储占用，再估算每月模型调用费用。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
tags: ["PostgreSQL", "pgvector", "HNSW", "RAG", "性能"]
featured: false
draft: false
---
调完索引，检索快了几十毫秒，先看看排进前几位的还是不是原来那些段落。先保存同一批查询的精确检索结果，再调整 HNSW。每次修改都用同一套问题和过滤条件对账，速度和召回才有共同的参照。

本文示例使用 PostgreSQL 16 和余弦距离向量列。请按服务实际表名、向量维度和过滤条件调整。先确认安装的扩展版本，因为 pgvector 1.0 调整了 HNSW iterative scan 的默认行为。

```sql
SELECT extversion
FROM pg_extension
WHERE extname = 'vector';
```

配套 RAG 示例设置 1,536 维余弦向量与 HNSW。本文提供一套可重复的测量方法，用来核对这些选择是否适合当前负载。

## 没有业务表，先造 4,000 行练手

准备一个只供练习的空数据库，确认服务器已安装 pgvector。若上面的查询没有返回版本号，先在练习库执行 `CREATE EXTENSION IF NOT EXISTS vector;`，再查一次。下文的 `strict_order` 需要支持迭代扫描的版本。

这次把每条记录的向量缩到三维，第二、三个数固定，让第一个数慢慢接近查询向量的 0.1。每逢编号是 7 的倍数，就把这条记录分给 B 店。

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

当查询计划使用表扫描时，pgvector 执行精确近邻检索。精确结果可以作为 Recall@k 的参考集。使用与应用一致的租户条件和 metadata 过滤，运行一组接近实际流量的问题。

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

初始批量入库后再创建索引。`m` 控制图中的连接数量，`ef_construction` 控制构建索引时使用的候选列表。更高的设置可以提升召回率，同时增加构建时间、写入成本和索引体积。

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS document_chunk_embedding_hnsw
ON document_chunk USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

使用和精确基线相同的向量、过滤条件与结果数量测量 ANN 查询。`ef_search` 扩大查询候选列表。过滤条件移除候选项时，iterative scan 可以继续搜索；`strict_order` 保留距离排序。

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

将 Recall@10、p50/p95 延迟、返回行数和 shared buffer 命中数与精确基线比较。每次运行使用相同的问题集。先调整 `ef_search`；当召回和写入速度需要另一种取舍时，再改 `m` 或 `ef_construction` 并重建索引。

在近似查询的执行计划里确认用到了 HNSW。若两边都走表扫描，满分召回说明不了索引的表现。这里按每条查询计算 `|近似 ID 集合 ∩ 精确 ID 集合| / |精确 ID 集合|`。例如，过滤后只有 8 个合格结果，近似检索找回 6 个，得分为 6/8。精确集为空时单列计数，跳过这条查询的比值。边界存在等距结果时，先约定并列如何计分。

过滤条件会在 ANN 扫描返回候选项时生效。选择性较强的租户过滤可能让结果数量低于 `LIMIT`。记录各查询的租户选择性和结果数量，并确认生产环境使用的扩展版本与 iterative scan 设置。

## 测量磁盘和请求开销

直接测量数据库对象。以下查询分别报告 heap、所有索引和表的总占用，其中总占用包含相关存储。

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

对账时把近邻重合率与答题所需的证据分开看。这里测出的 p95 覆盖数据库查询，用户等到答案出现还要另计时。磁盘看实际对象大小，模型费用按各类 token 用量和对应单价估算。

## 参考资料

- [pgvector 1.0.0 README：索引与性能](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md)
- [PostgreSQL：EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [Spring AI RAG 评估](/zh/blog/evaluate-rag-retrieval-and-answers/)
- [Spring AI 与 pgvector RAG 示例](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [可运行的示例项目](/zh/projects/)

## 读后有感

两张成绩单都是 6/8。要是半夜轮到我值班，漏一条重复的手册目录，翻个身还能睡。漏了停服前那一步，我大概得坐起来，把检索结果和手册从头对一遍。

## 思考

假设调高 `ef_search` 以后，停服步骤找回来了，同一组问题的数据库查询 p95 却从 80 毫秒涨到 130 毫秒，约定上限是 100 毫秒。先别切换。把两轮记录并排放好，想找个折中的设置，下轮试哪个方向？用户等到答案的时间还得从哪儿量到哪儿？
