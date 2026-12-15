---
title: "langchain-openai 1.3.0 · langchain-core in the dependency manifest"
description: "In langchain-openai, langchain-core went from “<2.0.0,>=1.4.0” in 1.2.2 to “<2.0.0,>=1.4.3” in 1.3.0. Check the shopping list before the installer starts swapping ingredients."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://pypi.org/project/langchain-openai/1.3.0/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-openai 1.2.2 → 1.3.0，langchain-core 的声明从「<2.0.0,>=1.4.0」变为「<2.0.0,>=1.4.3」。升级前对一遍采购单，免得安装时现场换菜。"
updatedDate: 2026-12-12
---

## Comparing 1.2.2 with 1.3.0

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.2 and 1.3.0. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.2.2 | `<2.0.0,>=1.4.0` |
| 1.3.0 | `<2.0.0,>=1.4.3` |

## Inspect both wheels

The comparison uses `langchain_openai-1.2.2-py3-none-any.whl` and `langchain_openai-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.2.2-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.3.0-py3-none-any.whl"
```

[PyPI · 1.2.2 · 2026-05-21](https://pypi.org/project/langchain-openai/1.2.2/#files) · [PyPI · 1.3.0 · 2026-06-09](https://pypi.org/project/langchain-openai/1.3.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `langchain-core 1.4.0` as a boundary case. It satisfies the specifier in `langchain-openai 1.2.2` and falls outside the one in 1.3.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-openai 1.3.0` meet both `<2.0.0,>=1.4.0` and `<2.0.0,>=1.4.3`? Which constraint could block a rollback?
