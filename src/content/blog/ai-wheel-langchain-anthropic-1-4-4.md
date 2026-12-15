---
title: "langchain-anthropic 1.4.4 · langchain-core in the dependency manifest"
description: "In langchain-anthropic, langchain-core went from “<2.0.0,>=1.3.2” in 1.4.3 to “<2.0.0,>=1.4.0” in 1.4.4. Check the shopping list before the installer starts swapping ingredients."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/langchain-anthropic/1.4.4/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langchain-anthropic 1.4.3 → 1.4.4，langchain-core 的声明从「<2.0.0,>=1.3.2」变为「<2.0.0,>=1.4.0」。升级前对一遍采购单，免得安装时现场换菜。"
updatedDate: 2026-12-12
---

## Comparing 1.4.3 with 1.4.4

Find `langchain-core` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.4.3 and 1.4.4. A dependency can also arrive through another package.

| Release | Declaration for langchain-core |
|---|---|
| 1.4.3 | `<2.0.0,>=1.3.2` |
| 1.4.4 | `<2.0.0,>=1.4.0` |

## Inspect both wheels

The comparison uses `langchain_anthropic-1.4.3-py3-none-any.whl` and `langchain_anthropic-1.4.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.4.3-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.4.4-py3-none-any.whl"
```

[PyPI · 1.4.3 · 2026-05-03](https://pypi.org/project/langchain-anthropic/1.4.3/#files) · [PyPI · 1.4.4 · 2026-05-28](https://pypi.org/project/langchain-anthropic/1.4.4/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `langchain-core 1.3.2` as a boundary case. It satisfies the specifier in `langchain-anthropic 1.4.3` and falls outside the one in 1.4.4. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langchain-core` used with `langchain-anthropic 1.4.4` meet both `<2.0.0,>=1.3.2` and `<2.0.0,>=1.4.0`? Which constraint could block a rollback?
