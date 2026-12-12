---
title: "langchain 1.2.15 · langgraph in the dependency manifest"
description: "Compare the langchain manifests for 1.2.14 and 1.2.15 to see how langgraph affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/langchain/1.2.15/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain 1.2.14 与 1.2.15 的发行元数据，检查 langgraph 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.2.14 with 1.2.15

Find `langgraph` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.14 and 1.2.15. A dependency can also arrive through another package.

| Release | Declaration for langgraph |
|---|---|
| 1.2.14 | `<1.2.0,>=1.1.1` |
| 1.2.15 | `<1.2.0,>=1.1.5` |

## Inspect both wheels

The comparison uses `langchain-1.2.14-py3-none-any.whl` and `langchain-1.2.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain-1.2.14-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.2.15-py3-none-any.whl"
```

[PyPI · 1.2.14 · 2026-03-31](https://pypi.org/project/langchain/1.2.14/#files) · [PyPI · 1.2.15 · 2026-04-03](https://pypi.org/project/langchain/1.2.15/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `langgraph 1.1.1` as a boundary case. It satisfies the specifier in `langchain 1.2.14` and falls outside the one in 1.2.15. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph` used with `langchain 1.2.15` meet both `<1.2.0,>=1.1.1` and `<1.2.0,>=1.1.5`? Which constraint could block a rollback?
