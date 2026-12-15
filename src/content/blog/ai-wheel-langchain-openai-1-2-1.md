---
title: "langchain-openai 1.2.1 · langchain-core in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In langchain-openai, langchain-core went from “<2.0.0,>=1.3.0” in 1.2.0 to “<2.0.0,>=1.3.2” in 1.2.1."
pubDate: 2026-04-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-24", "source": "https://pypi.org/project/langchain-openai/1.2.1/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。langchain-openai 1.2.0 → 1.2.1，langchain-core 的声明从「<2.0.0,>=1.3.0」变为「<2.0.0,>=1.3.2」。"
updatedDate: 2026-12-12
---

## Comparing 1.2.0 with 1.2.1

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.0 and 1.2.1. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.2.0 | `<2.0.0,>=1.3.0` |
| 1.2.1 | `<2.0.0,>=1.3.2` |

## Inspect both wheels

The comparison uses `langchain_openai-1.2.0-py3-none-any.whl` and `langchain_openai-1.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.2.1-py3-none-any.whl"
```

[PyPI · 1.2.0 · 2026-04-23](https://pypi.org/project/langchain-openai/1.2.0/#files) · [PyPI · 1.2.1 · 2026-04-24](https://pypi.org/project/langchain-openai/1.2.1/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `langchain-core 1.3.0` as a boundary case. It satisfies the specifier in `langchain-openai 1.2.0` and falls outside the one in 1.2.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-openai 1.2.1` meet both `<2.0.0,>=1.3.0` and `<2.0.0,>=1.3.2`? Which constraint could block a rollback?
