---
title: "langchain-anthropic 1.3.1 · langchain-core in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In langchain-anthropic, langchain-core went from “<2.0.0,>=1.2.0” in 1.3.0 to “<2.0.0,>=1.2.6” in 1.3.1."
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/langchain-anthropic/1.3.1/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。langchain-anthropic 1.3.0 → 1.3.1，langchain-core 的声明从「<2.0.0,>=1.2.0」变为「<2.0.0,>=1.2.6」。"
updatedDate: 2026-12-12
---

## Comparing 1.3.0 with 1.3.1

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.0 and 1.3.1. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.3.0 | `<2.0.0,>=1.2.0` |
| 1.3.1 | `<2.0.0,>=1.2.6` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.3.0-py3-none-any.whl` and `langchain_anthropic-1.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.3.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.3.1-py3-none-any.whl"
```

[PyPI · 1.3.0 · 2025-12-12](https://pypi.org/project/langchain-anthropic/1.3.0/#files) · [PyPI · 1.3.1 · 2026-01-05](https://pypi.org/project/langchain-anthropic/1.3.1/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langchain-core 1.2.0` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.3.0` and falls outside the one in 1.3.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.3.1` meet both `<2.0.0,>=1.2.0` and `<2.0.0,>=1.2.6`? Which constraint could block a rollback?
