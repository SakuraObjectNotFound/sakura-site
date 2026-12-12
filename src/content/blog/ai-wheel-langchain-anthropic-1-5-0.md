---
title: "langchain-anthropic 1.5.0 · langchain-core in the dependency manifest"
description: "Compare the langchain-anthropic manifests for 1.4.8 and 1.5.0 to see how langchain-core affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-07-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-21", "source": "https://pypi.org/project/langchain-anthropic/1.5.0/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-anthropic 1.4.8 与 1.5.0 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.4.8 with 1.5.0

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.8 and 1.5.0. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.4.8 | `<2.0.0,>=1.4.7` |
| 1.5.0 | `<2.0.0,>=1.5.0` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.4.8-py3-none-any.whl` and `langchain_anthropic-1.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.4.8-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.5.0-py3-none-any.whl"
```

[PyPI · 1.4.8 · 2026-06-26](https://pypi.org/project/langchain-anthropic/1.4.8/#files) · [PyPI · 1.5.0 · 2026-07-21](https://pypi.org/project/langchain-anthropic/1.5.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

Try `langchain-core 1.4.7` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.4.8` and falls outside the one in 1.5.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.5.0` meet both `<2.0.0,>=1.4.7` and `<2.0.0,>=1.5.0`? Which constraint could block a rollback?
