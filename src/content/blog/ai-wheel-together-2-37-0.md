---
title: "together 2.37.0 · StorageResource.create adds the named parameter instance_cluster_id"
description: "Comparing the 2.36.0 and 2.37.0 Python distributions reveals a change to StorageResource.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/together/2.37.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.36.0 和 2.37.0 两份 Python 发行文件，StorageResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.36.0 with 2.37.0

Compare the signature of `together.resources.beta.clusters.storage.StorageResource.create` in 2.36.0 and 2.37.0. Start with the arguments your application passes by name.

- New named parameters · `instance_cluster_id`

## Inspect both wheels

The comparison uses `together-2.36.0-py3-none-any.whl` and `together-2.37.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.36.0-py3-none-any.whl" "together.resources.beta.clusters.storage.StorageResource.create"
python inspect_ai_wheel.py "together-2.37.0-py3-none-any.whl" "together.resources.beta.clusters.storage.StorageResource.create"
```

[PyPI · 2.36.0 · 2026-09-23](https://pypi.org/project/together/2.36.0/#files) · [PyPI · 2.37.0 · 2026-09-25](https://pypi.org/project/together/2.37.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`together.resources.beta.clusters.storage.StorageResource.create` gained `instance_cluster_id` with a default in 2.37.0. I would first replay the call used in 2.36.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `instance_cluster_id` in 2.37.0? Which observable result would you compare with 2.36.0?
