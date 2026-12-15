---
title: "semantic-kernel 1.41.2 · pydantic in the dependency manifest"
description: "In semantic-kernel, pydantic went from “!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.12,>=2.0” in 1.41.1 to “!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0” in 1.41.2. A package has friends of friends. Direct requirements tell just one layer of the story."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/semantic-kernel/1.41.2/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "semantic-kernel 1.41.1 → 1.41.2，pydantic 的声明从「!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.12,>=2.0」变为「!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0」。包管理器有自己的朋友圈，直接依赖只占一层。"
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

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.41.2-py3-none-any.whl"
```

[PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files) · [PyPI · 1.41.2 · 2026-04-08](https://pypi.org/project/semantic-kernel/1.41.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `pydantic 2.12` as a boundary case. It satisfies the specifier in `semantic-kernel 1.41.2` and falls outside the one in 1.41.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `pydantic` used with `semantic-kernel 1.41.2` meet both `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.12,>=2.0` and `!=2.10.0,!=2.10.1,!=2.10.2,!=2.10.3,<2.13,>=2.0`? Which constraint could block a rollback?
