---
title: "pymilvus 3.0.4 · global_topology.fetch_topology adds the named parameter cached_version"
description: "Meet the new arrival. Did it bring a default? pymilvus 3.0.4 adds cached_version to the named parameters of global_topology.fetch_topology compared with 3.0.3."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/pymilvus/3.0.4/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？pymilvus 3.0.3 → 3.0.4，global_topology.fetch_topology 新增显式参数 cached_version。"
updatedDate: 2026-12-12
---

## Comparing 3.0.3 with 3.0.4

Compare the signature of `pymilvus.client.global_topology.fetch_topology` in 3.0.3 and 3.0.4. Start with the arguments your application passes by name.

- New named parameters · `cached_version`, `on_topology_change`

## Inspect both wheels

The comparison uses `pymilvus-3.0.3-py3-none-any.whl` and `pymilvus-3.0.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymilvus-3.0.3-py3-none-any.whl" "pymilvus.client.global_topology.fetch_topology"
python inspect_ai_wheel.py "pymilvus-3.0.4-py3-none-any.whl" "pymilvus.client.global_topology.fetch_topology"
```

[PyPI · 3.0.3 · 2026-11-10](https://pypi.org/project/pymilvus/3.0.3/#files) · [PyPI · 3.0.4 · 2026-11-30](https://pypi.org/project/pymilvus/3.0.4/#files)

## A regression check for your project

Take a working 3.0.3 call to `fetch_topology` and repeat it on 3.0.4 with the same arguments. Then pass `cached_version` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.4.

[This month in AI](/ai/month/2026-11/)

## Reflections

`pymilvus.client.global_topology.fetch_topology` gained `cached_version` with a default in 3.0.4. I would first replay the call used in 3.0.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `pymilvus.client.global_topology.fetch_topology`? What test would tell you whether it still controls `cached_version` after the move from 3.0.3 to 3.0.4?
