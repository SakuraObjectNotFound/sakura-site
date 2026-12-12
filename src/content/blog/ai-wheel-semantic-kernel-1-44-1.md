---
title: "semantic-kernel 1.44.1 · mcp in the dependency manifest"
description: "Compare the semantic-kernel manifests for 1.44.0 and 1.44.1 to see how mcp affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/semantic-kernel/1.44.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 1.44.0 与 1.44.1 的发行元数据，检查 mcp 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.44.0 with 1.44.1

Find `mcp` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.44.0 and 1.44.1. A dependency can also arrive through another package.

| Release | Declaration for mcp |
|---|---|
| 1.44.0 | `>=1.26.0` |
| 1.44.1 | `<2.0,>=1.26.0` |

## Inspect both wheels

The comparison uses `semantic_kernel-1.44.0-py3-none-any.whl` and `semantic_kernel-1.44.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.44.0-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.44.1-py3-none-any.whl"
```

[PyPI · 1.44.0 · 2026-07-07](https://pypi.org/project/semantic-kernel/1.44.0/#files) · [PyPI · 1.44.1 · 2026-08-06](https://pypi.org/project/semantic-kernel/1.44.1/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `mcp 2.0` as a boundary case. It satisfies the specifier in `semantic-kernel 1.44.0` and falls outside the one in 1.44.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `mcp` used with `semantic-kernel 1.44.1` meet both `>=1.26.0` and `<2.0,>=1.26.0`? Which constraint could block a rollback?
