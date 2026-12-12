---
title: "jax 0.11.2 · jaxlib in the dependency manifest"
description: "Compare the jax manifests for 0.11.1 and 0.11.2 to see how jaxlib affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-09-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-17", "source": "https://pypi.org/project/jax/0.11.2/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 jax 0.11.1 与 0.11.2 的发行元数据，检查 jaxlib 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.11.1 with 0.11.2

Find `jaxlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.11.1 and 0.11.2. A dependency can also arrive through another package.

| Release | Declaration for jaxlib |
|---|---|
| 0.11.1 | `<=0.11.1,>=0.11.1` |
| 0.11.2 | `<=0.11.2,>=0.11.2` |

## Inspect both wheels

The comparison uses `jax-0.11.1-py3-none-any.whl` and `jax-0.11.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "jax-0.11.1-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.11.2-py3-none-any.whl"
```

[PyPI · 0.11.1 · 2026-08-17](https://pypi.org/project/jax/0.11.1/#files) · [PyPI · 0.11.2 · 2026-09-17](https://pypi.org/project/jax/0.11.2/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `jaxlib 0.11.1` as a boundary case. It satisfies the specifier in `jax 0.11.1` and falls outside the one in 0.11.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `jaxlib` used with `jax 0.11.2` meet both `<=0.11.1,>=0.11.1` and `<=0.11.2,>=0.11.2`? Which constraint could block a rollback?
