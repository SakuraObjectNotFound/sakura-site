---
title: "langchain-openai 1.4.0 · langchain-core in the dependency manifest"
description: "Check the shopping list before the installer starts swapping ingredients. In langchain-openai, langchain-core went from “<2.0.0,>=1.4.9” in 1.3.5 to “<2.0.0,>=1.5.0” in 1.4.0."
pubDate: 2026-07-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-21", "source": "https://pypi.org/project/langchain-openai/1.4.0/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前对一遍采购单，免得安装时现场换菜。langchain-openai 1.3.5 → 1.4.0，langchain-core 的声明从「<2.0.0,>=1.4.9」变为「<2.0.0,>=1.5.0」。"
updatedDate: 2026-12-12
---

## Comparing 1.3.5 with 1.4.0

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.5 and 1.4.0. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.3.5 | `<2.0.0,>=1.4.9` |
| 1.4.0 | `<2.0.0,>=1.5.0` |

## Inspect both wheels

The comparison uses `langchain_openai-1.3.5-py3-none-any.whl` and `langchain_openai-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.3.5-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.4.0-py3-none-any.whl"
```

[PyPI · 1.3.5 · 2026-07-10](https://pypi.org/project/langchain-openai/1.3.5/#files) · [PyPI · 1.4.0 · 2026-07-21](https://pypi.org/project/langchain-openai/1.4.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

Try `langchain-core 1.4.9` as a boundary case. It satisfies the specifier in `langchain-openai 1.3.5` and falls outside the one in 1.4.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-openai 1.4.0` meet both `<2.0.0,>=1.4.9` and `<2.0.0,>=1.5.0`? Which constraint could block a rollback?
