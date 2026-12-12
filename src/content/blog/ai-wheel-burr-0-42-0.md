---
title: "burr 0.42.0 · apache-burr in the dependency manifest"
description: "Compare the burr manifests for 0.40.2 and 0.42.0 to see how apache-burr affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-07-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-18", "source": "https://pypi.org/project/burr/0.42.0/#files", "publisher": "burr · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 burr 0.40.2 与 0.42.0 的发行元数据，检查 apache-burr 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.40.2 with 0.42.0

Find `apache-burr` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.40.2 and 0.42.0. A dependency can also arrive through another package.

| Release | Declaration for apache-burr |
|---|---|
| 0.40.2 | not listed directly |
| 0.42.0 | `==0.42.0` |

## Inspect both wheels

The comparison uses `burr-0.40.2-py3-none-any.whl` and `burr-0.42.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "burr-0.40.2-py3-none-any.whl"
python inspect_ai_wheel.py "burr-0.42.0-py3-none-any.whl"
```

[PyPI · 0.40.2 · 2025-05-28](https://pypi.org/project/burr/0.40.2/#files) · [PyPI · 0.42.0 · 2026-07-18](https://pypi.org/project/burr/0.42.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

`burr 0.42.0` lists `apache-burr` as a direct dependency. I would check the 0.40.2 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `burr 0.42.0`, which package in your environment sets the tightest constraint on `apache-burr`? What version would the resolver pick after the upgrade?
