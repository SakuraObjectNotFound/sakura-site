---
title: "langchain 1.4.6 · langgraph in the dependency manifest"
description: "In langchain, langgraph went from “<1.3.0,>=1.2.11” in 1.4.5 to “<1.3.0,>=1.2.12” in 1.4.6. Ask the wheel who’s invited and the lockfile who actually came."
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/langchain/1.4.6/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain 1.4.5 → 1.4.6，langgraph 的声明从「<1.3.0,>=1.2.11」变为「<1.3.0,>=1.2.12」。这趟升级带谁同行，发行包和锁文件得分开问。"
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
