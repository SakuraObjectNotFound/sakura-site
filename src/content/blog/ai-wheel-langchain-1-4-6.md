---
title: "langchain 1.4.6 · langgraph in the dependency manifest"
description: "Compare the langchain manifests for 1.4.5 and 1.4.6 to see how langgraph affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/langchain/1.4.6/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain 1.4.5 与 1.4.6 的发行元数据，检查 langgraph 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.4.5 with 1.4.6

Find `langgraph` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.5 and 1.4.6. A dependency can also arrive through another package.

| Release | Declaration for langgraph |
|---|---|
| 1.4.5 | `<1.3.0,>=1.2.11` |
| 1.4.6 | `<1.3.0,>=1.2.12` |

## Inspect both wheels

The comparison uses `langchain-1.4.5-py3-none-any.whl` and `langchain-1.4.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain-1.4.5-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.4.6-py3-none-any.whl"
```

[PyPI · 1.4.5 · 2026-10-12](https://pypi.org/project/langchain/1.4.5/#files) · [PyPI · 1.4.6 · 2026-10-14](https://pypi.org/project/langchain/1.4.6/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `langgraph 1.2.11` as a boundary case. It satisfies the specifier in `langchain 1.4.5` and falls outside the one in 1.4.6. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph` used with `langchain 1.4.6` meet both `<1.3.0,>=1.2.11` and `<1.3.0,>=1.2.12`? Which constraint could block a rollback?
