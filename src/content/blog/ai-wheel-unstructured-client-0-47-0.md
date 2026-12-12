---
title: "unstructured-client 0.47.0 · certifi in the dependency manifest"
description: "Compare the unstructured-client manifests for 0.46.4 and 0.47.0 to see how certifi affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/unstructured-client/0.47.0/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 unstructured-client 0.46.4 与 0.47.0 的发行元数据，检查 certifi 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.46.4 with 0.47.0

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.46.4 and 0.47.0. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 0.46.4 | not listed directly |
| 0.47.0 | `>=2026.10.19` |

## Inspect both wheels

The comparison uses `unstructured_client-0.46.4-py3-none-any.whl` and `unstructured_client-0.47.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unstructured_client-0.46.4-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.47.0-py3-none-any.whl"
```

[PyPI · 0.46.4 · 2026-10-19](https://pypi.org/project/unstructured-client/0.46.4/#files) · [PyPI · 0.47.0 · 2026-11-05](https://pypi.org/project/unstructured-client/0.47.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`unstructured-client 0.47.0` lists `certifi` as a direct dependency. I would check the 0.46.4 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `unstructured-client 0.47.0`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?
