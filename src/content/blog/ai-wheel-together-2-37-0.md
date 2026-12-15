---
title: "together 2.37.0 · StorageResource.create adds the named parameter instance_cluster_id"
description: "Give your editor’s completion list a second look. together 2.37.0 adds instance_cluster_id to the named parameters of StorageResource.create compared with 2.36.0."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/together/2.37.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "编辑器的补全名单可以多看一眼了。together 2.36.0 → 2.37.0，StorageResource.create 新增显式参数 instance_cluster_id。"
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
