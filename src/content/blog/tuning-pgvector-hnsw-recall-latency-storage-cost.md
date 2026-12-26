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
Suppose a support agent looks up shutdown instructions. A new index cuts tens of milliseconds from the search, but the passage saying “back up first” disappears from the top ten. Where did it go?

Fix the questions, manual revision and filters. First have the database compare every eligible passage and save the ten nearest IDs. Then try HNSW. The index connects vectors in a graph. Following links to nearby vectors can save many comparisons and can also miss a passage. Put the two lists side by side to see what the faster search cost.

The examples use PostgreSQL 16 and a cosine-distance vector column. Replace table names, dimensions, and filters with the schema in your service. Check the installed extension first because pgvector 1.0 changed HNSW iterative-scan defaults.

```sql
SELECT extversion
FROM pg_extension
WHERE extname = 'vector';
```

The companion RAG demo stores 1,536 numbers per passage. That list of numbers is its vector. We will start with just three numbers written directly in SQL, so the exercise needs no model.

## Start with 4,000 rows in an empty database

Use an empty practice database on a server with pgvector installed. If the query above returns no version, run `CREATE EXTENSION IF NOT EXISTS vector;` there and check again. The `strict_order` option below needs a version with iterative scans.

Divide each ID by 10,000 for the first component and keep the other two at 0.2 and 0.3. Give every seventh row to shop B and all remaining rows to shop A.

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

Start with `WHERE`. Only rows from shop A qualify. The `<=>` operator calculates cosine distance, with the smallest distances first. `LIMIT 10` keeps ten rows. Look for a sequential scan, `Seq Scan`, in the plan and save the exact results to score the next run. With real data, apply the actual tenant and metadata filters for each question.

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

Build the index after the bulk load. `m` controls graph connections. `ef_construction` controls the size of the candidate list considered during construction. Keeping more links costs space. Examining more candidates takes time. Both settings can affect recall and subsequent writes.

Watch the `IF NOT EXISTS` clause. If the practice database already has an index with that name, editing the parameters and rerunning this statement leaves the old index in place. To compare two builds, start with two identical copies of the practice data without that index. Build one configuration in each and record both build times.

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS document_chunk_embedding_hnsw
ON document_chunk USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

Keep the query vector, shop A filter and ten-row limit unchanged. Here `ef_search` is 80. It controls the candidate list during search. If the search finds 1001, for instance, the shop filter removes it. An iterative scan can keep looking for more candidates. The `strict_order` option preserves distance order.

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

Look for `document_chunk_embedding_hnsw` in the second plan. If both runs scanned the table, identical IDs tell you nothing about the new index. Once you have both lists, circle every ID on the exact list that also appears on the approximate one.

Divide the number circled by the length of the exact list for this query’s Recall@10. Finding all ten exact neighbours in a different order earns full credit. If only eight qualify after filtering and six are recovered, score it as 6/8. Count empty reference sets separately and skip the division. Agree how to score ties at tenth place before running the test.

When a shop owns a small fraction of the rows, filtering can leave fewer than ten results. Record that fraction, the number returned, the plan’s shared buffer hits and the extension version. Match production’s iterative scan settings.

Change `ef_search` and replay the whole question set. Sort ordinary query times from fastest to slowest. Look at the middle value (p50) and the time by which about 95% have finished (p95). If recall, latency or write throughput still falls short, consider the cost of rebuilding with different graph settings.

## Measure disk and request costs

The three columns measure the table’s main data, all its indexes and the total including associated storage. The practice table has a primary key, so `index_size` includes that index too. To measure just the HNSW index, run `SELECT pg_size_pretty(pg_relation_size('document_chunk_embedding_hnsw'));` separately.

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

For the support agent, add one more timestamp. When did the answer appear on screen? The p95 above stops when the database returns its results.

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
