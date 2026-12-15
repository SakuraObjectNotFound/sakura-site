---
title: "Tuning pgvector HNSW: Recall, Latency, and Storage Cost"
description: "Quick answers, good recall, finite disk. Time pgvector HNSW against exact search, weigh the index and work out a month’s token bill."
summaryZh: "搜得快、找得准、硬盘还得装得下。用同一套问题给 pgvector HNSW 计时、算召回，再给一个月的 token 算账。"
pubDate: 2026-12-10
updatedDate: "2026-12-12"
tags: ["PostgreSQL", "pgvector", "HNSW", "RAG", "Performance"]
featured: false
draft: false
---

A faster lookup can still lose the passage a reader needs. Save the exact-search neighbours for a fixed set of questions before tuning HNSW. Replay the same filters and inputs at each setting so latency and recall share a baseline.

The examples use PostgreSQL 16 and a cosine-distance vector column. Replace table names, dimensions, and filters with the schema in your service. Check the installed extension first because pgvector 1.0 changed HNSW iterative-scan defaults.

```sql
SELECT extversion
FROM pg_extension
WHERE extname = 'vector';
```

The companion RAG demo configures a 1,536-dimensional cosine vector and HNSW. This guide gives a repeatable way to measure that choice against the workload.

## Build an exact-search baseline

pgvector performs exact nearest-neighbor search when the query plan uses a table scan. Exact results provide the reference set for Recall@k. Run a fixed set of production-shaped questions with the same tenant and metadata filters used by the application.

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
COMMIT;
```

Use valid vectors with the same dimension as the column. Save the top-k IDs from each exact query as the reference set. This scan gives a recall baseline and a latency measurement for the corpus size at the time of the run.

## Add HNSW and tune one variable at a time

Create the index after the initial bulk load. `m` controls graph connections; `ef_construction` controls the candidate list used during index construction. Higher values can improve recall and increase build time, write cost, and index size.

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS document_chunk_embedding_hnsw
ON document_chunk USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

Measure the approximate query using the same query vector, filter, and limit as the exact baseline. `ef_search` expands the query candidate list. Iterative scans can continue searching when filters remove candidates; `strict_order` retains distance order.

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
COMMIT;
```

Compare Recall@10, p50/p95 latency, returned row count, and shared buffer hits with the exact baseline. Keep the same query set for each run. Change `ef_search` first; change `m` or `ef_construction` when the recall and write-speed trade-off calls for a rebuilt index.

Filters apply to ANN candidates as the scan returns them. A selective tenant filter can leave fewer than `LIMIT` rows in the result. Record each query's tenant selectivity and result count; use the extension version and iterative-scan settings that production runs.

## Measure disk and request costs

Measure the database objects directly. This query reports heap, all indexes, and total table footprint, including associated storage.

```sql
SELECT
  pg_size_pretty(pg_relation_size('document_chunk')) AS table_size,
  pg_size_pretty(pg_indexes_size('document_chunk')) AS index_size,
  pg_size_pretty(pg_total_relation_size('document_chunk')) AS total_size;
```

For a managed database, add allocated compute, storage, backups, and network transfer using the provider's current rate card. Track embedding tokens during ingestion and chat input/output tokens during queries. A monthly estimate can use:

```text
database compute
+ allocated storage in GB × current storage price
+ backup storage and network transfer
+ new document tokens × embedding price
+ query input/output tokens × chat model prices
```

The vector payload for single-precision `vector(d)` values is roughly `4 × d` bytes per row before row headers, metadata, TOAST behavior, and index overhead. The measured database sizes give the storage number for your actual schema. HNSW indexes use additional disk and memory; use `halfvec` or quantization after a recall run shows that the reduced representation meets your quality target.

## Keep the benchmark useful

Record the extension version, PostgreSQL version, corpus snapshot, embedding model, query set, filters, `ef_search`, index build duration, index size, Recall@k, p95 latency, and token totals. This record lets a later model or corpus change be compared against the same target.

pgvector 1.0.0, released on 2026-12-08, enables iterative HNSW scans by default and changes IVFFlat's default probe count. It drops support for PostgreSQL 13 and 14. Check the [1.0.0 upgrade notes](https://github.com/pgvector/pgvector/blob/v1.0.0/CHANGELOG.md) and the PostgreSQL version before upgrading.

An index is a measured trade-off: Recall@k describes retrieved evidence, p95 describes user wait, relation sizes describe database storage, and token usage describes model spend. Tune to the limits your question set and budget can show.

## References

- [pgvector 1.0.0 README: indexing and performance](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md)
- [PostgreSQL: EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [RAG evaluation in Spring AI](/blog/evaluate-rag-retrieval-and-answers/)
- [RAG with Spring AI and pgvector](/blog/spring-ai-rag-existing-spring-boot/)
- [Runnable project examples](/projects/)

## Reflections

Two settings can tie on mean recall and miss very different questions. One misses ten paraphrases. The other misses the only shutdown procedure. A separate score for critical queries tells me what I traded for a few milliseconds.

## A question to consider

Which queries deserve an exact search after the approximate one? What signal would trigger that extra work?
