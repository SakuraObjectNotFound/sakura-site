---
title: "langgraph 1.2.23 · langgraph-prebuilt in the dependency manifest"
description: "Ask the wheel who’s invited and the lockfile who actually came. In langgraph, langgraph-prebuilt went from “<1.2.0,>=1.1.0” in 1.2.22 to “<1.2.0,>=1.1.3” in 1.2.23."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/langgraph/1.2.23/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "这趟升级带谁同行，发行包和锁文件得分开问。langgraph 1.2.22 → 1.2.23，langgraph-prebuilt 的声明从「<1.2.0,>=1.1.0」变为「<1.2.0,>=1.1.3」。"
updatedDate: 2026-12-12
---

## Comparing 1.2.22 with 1.2.23

Find `langgraph-prebuilt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.22 and 1.2.23. A dependency can also arrive through another package.

| Release | Declaration for langgraph-prebuilt |
|---|---|
| 1.2.22 | `<1.2.0,>=1.1.0` |
| 1.2.23 | `<1.2.0,>=1.1.3` |

## Inspect both wheels

The comparison uses `langgraph-1.2.22-py3-none-any.whl` and `langgraph-1.2.23-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.2.22-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.2.23-py3-none-any.whl"
```

[PyPI · 1.2.22 · 2026-11-14](https://pypi.org/project/langgraph/1.2.22/#files) · [PyPI · 1.2.23 · 2026-11-19](https://pypi.org/project/langgraph/1.2.23/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `langgraph-prebuilt 1.1.0` as a boundary case. It satisfies the specifier in `langgraph 1.2.22` and falls outside the one in 1.2.23. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph-prebuilt` used with `langgraph 1.2.23` meet both `<1.2.0,>=1.1.0` and `<1.2.0,>=1.1.3`? Which constraint could block a rollback?
