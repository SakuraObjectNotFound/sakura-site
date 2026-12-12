---
title: "semantic-kernel 1.41.2 · pydantic in the dependency manifest"
description: "Compare the semantic-kernel manifests for 1.41.1 and 1.41.2 to see how pydantic affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/semantic-kernel/1.41.2/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 1.41.1 与 1.41.2 的发行元数据，检查 pydantic 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.41.1 with 1.41.2

Find `pydantic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.41.1 and 1.41.2. A dependency can also arrive through another package.

| Release | Declaration for pydantic |
|---|---|
| 1.41.1 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.12,>=2.0` |
| 1.41.2 | `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0` |

## Inspect both wheels

The comparison uses `semantic_kernel-1.41.1-py3-none-any.whl` and `semantic_kernel-1.41.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.41.2-py3-none-any.whl"
```

[PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files) · [PyPI · 1.41.2 · 2026-04-08](https://pypi.org/project/semantic-kernel/1.41.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for pydantic beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `pydantic`? What version would the resolver pick after the upgrade?
