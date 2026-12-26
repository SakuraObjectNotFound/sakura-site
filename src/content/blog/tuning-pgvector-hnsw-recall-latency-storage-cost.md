---
title: "Tuning pgvector HNSW: Recall, Latency, and Storage Cost"
description: "Measure pgvector HNSW recall, latency and storage on a fixed query set, then estimate monthly model costs."
summaryZh: "固定一组查询，测量 pgvector HNSW 的召回、延迟和存储占用，再估算每月模型调用费用。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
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

## Start with 4,000 rows in an empty database

Use an empty practice database on a server with pgvector installed. If the query above returns no version, run `CREATE EXTENSION IF NOT EXISTS vector;` there and check again. The `strict_order` option below needs a version with iterative scans.

Use just three dimensions. Hold the last two components constant and let the first approach 0.1 in the query vector. Every seventh row belongs to shop B.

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

Predict two IDs. Row 1000 matches the query vector exactly and belongs to shop A. Its neighbour 1001 belongs to shop B. Look for 1000 in both result sets and check that 1001 stays out. Run `CREATE INDEX CONCURRENTLY` as a separate statement with autocommit enabled, outside any transaction block.

In a local PGlite run with PostgreSQL 19.0 and pgvector 1.0.0 the plan switched from a sequential scan to HNSW. The two top tens shared all ten IDs, with a difference in order. If your second plan still says sequential scan, you have yet to measure HNSW.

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

SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;
COMMIT;
```

The examples show only three components. For a 1,536-dimensional column, replace all four literals with the same full, nonzero query vector. The exact search here and the approximate search below each use it twice, once for the plan and once to retrieve IDs. `EXPLAIN ANALYZE` runs the query and shows the plan. To get the actual IDs, run the second `SELECT` before `COMMIT` while the `SET LOCAL` options still apply. Verify that the baseline plan bypasses HNSW and save the IDs. Compare both paths on a fixed corpus snapshot and time ordinary queries separately.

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

SELECT id
FROM document_chunk
WHERE tenant_id = 'tenant-a'
ORDER BY embedding <=> '[0.1,0.2,0.3]'::vector
LIMIT 10;
COMMIT;
```

Compare Recall@10, p50/p95 latency, returned row count, and shared buffer hits with the exact baseline. Keep the same query set for each run. Change `ef_search` first; change `m` or `ef_construction` when the recall and write-speed trade-off calls for a rebuilt index.

Check that the approximate plan actually uses HNSW. Two table scans can agree perfectly without testing the index. For each query, divide the size of the ID intersection by the size of the exact set. If only eight rows qualify and the approximate search recovers six, score it as 6/8. Count empty reference sets separately and omit them from this ratio. Decide how to score distance ties at the cutoff in advance.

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

Add one more column to the query that scored 6/8. Record the passage ID a reviewer confirmed contains the answer. If the shutdown instructions are among the two missing neighbours, the reader is still short of evidence. If exact search missed that passage too, even a perfect match between the two lists calls for a check of the source material and filters.

Track agreement with exact search separately from coverage of the evidence needed to answer the question. The p95 measured here covers database queries. Time the wait for a visible answer separately. Use the measured relation sizes for storage and the appropriate rates for each category of token to estimate model costs.

## References

- [pgvector 1.0.0 README: indexing and performance](https://github.com/pgvector/pgvector/blob/v1.0.0/README.md)
- [PostgreSQL: EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [RAG evaluation in Spring AI](/blog/evaluate-rag-retrieval-and-answers/)
- [RAG with Spring AI and pgvector](/blog/spring-ai-rag-existing-spring-boot/)
- [Runnable project examples](/projects/)

## Reflections

Suppose I’m on the night shift looking up how to shut a service down. First I get the preparations. Next I’m reading how to start it up again. The two missing passages are the bit in between. I’ll sign off on six out of eight. I’d like to leave that shutdown button alone for a moment.

## A question to consider

Raising `ef_search` from 40 to 80 brings back the shutdown instructions. Database p95 rises from 80 ms to 130 ms against a 100 ms limit. Pick a value in between and leave everything else alone. What evidence from the next run would persuade you to keep it?
