---
title: "langchain-anthropic 1.4.1 · anthropic in the dependency manifest"
description: "Ask the wheel who’s invited and the lockfile who actually came. In langchain-anthropic, anthropic went from “<1.0.0,>=0.85.0” in 1.4.0 to “<1.0.0,>=0.96.0” in 1.4.1."
pubDate: 2026-04-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-17", "source": "https://pypi.org/project/langchain-anthropic/1.4.1/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这趟升级带谁同行，发行包和锁文件得分开问。langchain-anthropic 1.4.0 → 1.4.1，anthropic 的声明从「<1.0.0,>=0.85.0」变为「<1.0.0,>=0.96.0」。"
updatedDate: 2026-12-12
---

## Comparing 1.4.0 with 1.4.1

Find `anthropic` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.0 and 1.4.1. A dependency can also arrive through another package.

| Release | Declaration for anthropic |
|---|---|
| 1.4.0 | `<1.0.0,>=0.85.0` |
| 1.4.1 | `<1.0.0,>=0.96.0` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.4.0-py3-none-any.whl` and `langchain_anthropic-1.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.4.0-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.4.1-py3-none-any.whl"
```

[PyPI · 1.4.0 · 2026-03-17](https://pypi.org/project/langchain-anthropic/1.4.0/#files) · [PyPI · 1.4.1 · 2026-04-17](https://pypi.org/project/langchain-anthropic/1.4.1/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `anthropic 0.85.0` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.4.0` and falls outside the one in 1.4.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `anthropic` used with `langchain-anthropic 1.4.1` meet both `<1.0.0,>=0.85.0` and `<1.0.0,>=0.96.0`? Which constraint could block a rollback?
