---
title: "langchain-openai 1.2.2 · langchain-core in the dependency manifest"
description: "In langchain-openai, langchain-core went from “<2.0.0,>=1.3.2” in 1.2.1 to “<2.0.0,>=1.4.0” in 1.2.2. Who invited it into the environment? Start with the wheel’s guest list."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/langchain-openai/1.2.2/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-openai 1.2.1 → 1.2.2，langchain-core 的声明从「<2.0.0,>=1.3.2」变为「<2.0.0,>=1.4.0」。谁把它带进环境的？先翻发行包的直接依赖。"
updatedDate: 2026-12-12
---

## Comparing 1.2.1 with 1.2.2

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.1 and 1.2.2. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.2.1 | `<2.0.0,>=1.3.2` |
| 1.2.2 | `<2.0.0,>=1.4.0` |

## Inspect both wheels

The comparison uses `langchain_openai-1.2.1-py3-none-any.whl` and `langchain_openai-1.2.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.2.2-py3-none-any.whl"
```

[PyPI · 1.2.1 · 2026-04-24](https://pypi.org/project/langchain-openai/1.2.1/#files) · [PyPI · 1.2.2 · 2026-05-21](https://pypi.org/project/langchain-openai/1.2.2/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `langchain-core 1.3.2` as a boundary case. It satisfies the specifier in `langchain-openai 1.2.1` and falls outside the one in 1.2.2. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-openai 1.2.2` meet both `<2.0.0,>=1.3.2` and `<2.0.0,>=1.4.0`? Which constraint could block a rollback?
