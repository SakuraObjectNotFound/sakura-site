---
title: "langchain-anthropic 1.4.7 · langchain-core in the dependency manifest"
description: "In langchain-anthropic, langchain-core went from “<2.0.0,>=1.4.6” in 1.4.6 to “<2.0.0,>=1.4.7” in 1.4.7. Lay both ingredient labels flat and spot the substitution."
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/langchain-anthropic/1.4.7/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-anthropic 1.4.6 → 1.4.7，langchain-core 的声明从「<2.0.0,>=1.4.6」变为「<2.0.0,>=1.4.7」。两张配料表摊开，找出那味变了的料。"
updatedDate: 2026-12-12
---

## Comparing 1.4.6 with 1.4.7

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.6 and 1.4.7. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.4.6 | `<2.0.0,>=1.4.6` |
| 1.4.7 | `<2.0.0,>=1.4.7` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.4.6-py3-none-any.whl` and `langchain_anthropic-1.4.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.4.6-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.4.7-py3-none-any.whl"
```

[PyPI · 1.4.6 · 2026-06-12](https://pypi.org/project/langchain-anthropic/1.4.6/#files) · [PyPI · 1.4.7 · 2026-06-22](https://pypi.org/project/langchain-anthropic/1.4.7/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `langchain-core 1.4.6` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.4.6` and falls outside the one in 1.4.7. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.4.7` meet both `<2.0.0,>=1.4.6` and `<2.0.0,>=1.4.7`? Which constraint could block a rollback?
