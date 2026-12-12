---
title: "weaviate-client 4.20.3 · authlib in the dependency manifest"
description: "Compare the weaviate-client manifests for 4.20.2 and 4.20.3 to see how authlib affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/weaviate-client/4.20.3/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 4.20.2 与 4.20.3 的发行元数据，检查 authlib 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 4.20.2 with 4.20.3

Find `authlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.20.2 and 4.20.3. A dependency can also arrive through another package.

| Release | Declaration for authlib |
|---|---|
| 4.20.2 | `<2.0.0,>=1.6.5` |
| 4.20.3 | `<2.0.0,>=1.6.7` |

## Inspect both wheels

The comparison uses `weaviate_client-4.20.2-py3-none-any.whl` and `weaviate_client-4.20.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.20.2-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.20.3-py3-none-any.whl"
```

[PyPI · 4.20.2 · 2026-03-04](https://pypi.org/project/weaviate-client/4.20.2/#files) · [PyPI · 4.20.3 · 2026-03-05](https://pypi.org/project/weaviate-client/4.20.3/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for authlib beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `authlib`? What version would the resolver pick after the upgrade?
