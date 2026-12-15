---
title: "langchain-openai 1.5.0 · certifi in the dependency manifest"
description: "In langchain-openai, certifi went from “no direct entry” in 1.4.3 to “>=2024.6.2” in 1.5.0. A direct requirement changed its tune. Ask the lockfile for its side."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/langchain-openai/1.5.0/#files", "publisher": "langchain-openai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-openai 1.4.3 → 1.5.0，certifi 的声明从「未列入直接依赖」变为「>=2024.6.2」。直接依赖改了口风，别忘了问问锁文件。"
updatedDate: 2026-12-12
---

## Comparing 1.4.3 with 1.5.0

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.3 and 1.5.0. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 1.4.3 | not listed directly |
| 1.5.0 | `>=2024.6.2` |

## Inspect both wheels

The comparison uses `langchain_openai-1.4.3-py3-none-any.whl` and `langchain_openai-1.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_openai-1.4.3-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_openai-1.5.0-py3-none-any.whl"
```

[PyPI · 1.4.3 · 2026-08-10](https://pypi.org/project/langchain-openai/1.4.3/#files) · [PyPI · 1.5.0 · 2026-08-13](https://pypi.org/project/langchain-openai/1.5.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`langchain-openai 1.5.0` lists `certifi` as a direct dependency. I would check the 1.4.3 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `langchain-openai 1.5.0`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?
