---
title: "langgraph 1.1.10 · langgraph-prebuilt in the dependency manifest"
description: "In langgraph, langgraph-prebuilt went from “<1.1.0,>=1.0.9” in 1.1.9 to “<1.1.0,>=1.0.12” in 1.1.10. Who invited it into the environment? Start with the wheel’s guest list."
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/langgraph/1.1.10/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "langgraph 1.1.9 → 1.1.10，langgraph-prebuilt 的声明从「<1.1.0,>=1.0.9」变为「<1.1.0,>=1.0.12」。谁把它带进环境的？先翻发行包的直接依赖。"
updatedDate: 2026-12-12
---

## Comparing 1.1.9 with 1.1.10

Find `langgraph-prebuilt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.9 and 1.1.10. A dependency can also arrive through another package.

| Release | Declaration for langgraph-prebuilt |
|---|---|
| 1.1.9 | `<1.1.0,>=1.0.9` |
| 1.1.10 | `<1.1.0,>=1.0.12` |

## Inspect both wheels

The comparison uses `langgraph-1.1.9-py3-none-any.whl` and `langgraph-1.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.1.9-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.1.10-py3-none-any.whl"
```

[PyPI · 1.1.9 · 2026-04-21](https://pypi.org/project/langgraph/1.1.9/#files) · [PyPI · 1.1.10 · 2026-04-27](https://pypi.org/project/langgraph/1.1.10/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `langgraph-prebuilt 1.0.9` as a boundary case. It satisfies the specifier in `langgraph 1.1.9` and falls outside the one in 1.1.10. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph-prebuilt` used with `langgraph 1.1.10` meet both `<1.1.0,>=1.0.9` and `<1.1.0,>=1.0.12`? Which constraint could block a rollback?
