---
title: "langchain-text-splitters 1.1.2 · langchain-core in the dependency manifest"
description: "Compare the langchain-text-splitters manifests for 1.1.1 and 1.1.2 to see how langchain-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/langchain-text-splitters/1.1.2/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-text-splitters 1.1.1 与 1.1.2 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.1.1 with 1.1.2

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.1 and 1.1.2. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.1.1 | `<2.0.0,>=1.2.13` |
| 1.1.2 | `<2.0.0,>=1.2.31` |

## Inspect both wheels

The comparison uses `langchain_text_splitters-1.1.1-py3-none-any.whl` and `langchain_text_splitters-1.1.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.2-py3-none-any.whl"
```

[PyPI · 1.1.1 · 2026-02-18](https://pypi.org/project/langchain-text-splitters/1.1.1/#files) · [PyPI · 1.1.2 · 2026-04-16](https://pypi.org/project/langchain-text-splitters/1.1.2/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `langchain-core 1.2.13` as a boundary case. It satisfies the specifier in `langchain-text-splitters 1.1.1` and falls outside the one in 1.1.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-text-splitters 1.1.2` meet both `<2.0.0,>=1.2.13` and `<2.0.0,>=1.2.31`? Which constraint could block a rollback?
