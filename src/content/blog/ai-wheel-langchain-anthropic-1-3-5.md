---
title: "langchain-anthropic 1.3.5 · langchain-core in the dependency manifest"
description: "Ask the wheel who’s invited and the lockfile who actually came. In langchain-anthropic, langchain-core went from “<2.0.0,>=1.2.15” in 1.3.4 to “<2.0.0,>=1.2.19” in 1.3.5."
pubDate: 2026-03-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-14", "source": "https://pypi.org/project/langchain-anthropic/1.3.5/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这趟升级带谁同行，发行包和锁文件得分开问。langchain-anthropic 1.3.4 → 1.3.5，langchain-core 的声明从「<2.0.0,>=1.2.15」变为「<2.0.0,>=1.2.19」。"
updatedDate: 2026-12-12
---

## Comparing 1.3.4 with 1.3.5

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.4 and 1.3.5. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.3.4 | `<2.0.0,>=1.2.15` |
| 1.3.5 | `<2.0.0,>=1.2.19` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.3.4-py3-none-any.whl` and `langchain_anthropic-1.3.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.3.4-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.3.5-py3-none-any.whl"
```

[PyPI · 1.3.4 · 2026-02-24](https://pypi.org/project/langchain-anthropic/1.3.4/#files) · [PyPI · 1.3.5 · 2026-03-14](https://pypi.org/project/langchain-anthropic/1.3.5/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `langchain-core 1.2.15` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.3.4` and falls outside the one in 1.3.5. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.3.5` meet both `<2.0.0,>=1.2.15` and `<2.0.0,>=1.2.19`? Which constraint could block a rollback?
