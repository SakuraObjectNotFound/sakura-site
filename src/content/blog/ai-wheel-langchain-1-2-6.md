---
title: "langchain 1.2.6 · langchain-core in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In langchain, langchain-core went from “<2.0.0,>=1.2.1” in 1.2.4 to “<2.0.0,>=1.2.7” in 1.2.6."
pubDate: 2026-01-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-16", "source": "https://pypi.org/project/langchain/1.2.6/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。langchain 1.2.4 → 1.2.6，langchain-core 的声明从「<2.0.0,>=1.2.1」变为「<2.0.0,>=1.2.7」。"
updatedDate: 2026-12-12
---

## Comparing 1.2.4 with 1.2.6

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.4 and 1.2.6. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.2.4 | `<2.0.0,>=1.2.1` |
| 1.2.6 | `<2.0.0,>=1.2.7` |

## Inspect both wheels

The comparison uses `langchain-1.2.4-py3-none-any.whl` and `langchain-1.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain-1.2.4-py3-none-any.whl"
python inspect_ai_wheel.py "langchain-1.2.6-py3-none-any.whl"
```

[PyPI · 1.2.4 · 2026-01-14](https://pypi.org/project/langchain/1.2.4/#files) · [PyPI · 1.2.6 · 2026-01-16](https://pypi.org/project/langchain/1.2.6/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `langchain-core 1.2.1` as a boundary case. It satisfies the specifier in `langchain 1.2.4` and falls outside the one in 1.2.6. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain 1.2.6` meet both `<2.0.0,>=1.2.1` and `<2.0.0,>=1.2.7`? Which constraint could block a rollback?
