---
title: "langfuse 4.16.0 · opentelemetry-api in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In langfuse, opentelemetry-api went from “<2,>=1.33.1” in 4.15.6 to “<2,>=1.45.0” in 4.16.0."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/langfuse/4.16.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。langfuse 4.15.6 → 4.16.0，opentelemetry-api 的声明从「<2,>=1.33.1」变为「<2,>=1.45.0」。"
updatedDate: 2026-12-12
---

## Comparing 4.15.6 with 4.16.0

Find `opentelemetry-api` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.15.6 and 4.16.0. A dependency can also arrive through another package.

| Release | Declaration for opentelemetry-api |
|---|---|
| 4.15.6 | `<2,>=1.33.1` |
| 4.16.0 | `<2,>=1.45.0` |

## Inspect both wheels

The comparison uses `langfuse-4.15.6-py3-none-any.whl` and `langfuse-4.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-4.15.6-py3-none-any.whl"
python inspect_ai_wheel.py "langfuse-4.16.0-py3-none-any.whl"
```

[PyPI · 4.15.6 · 2026-09-24](https://pypi.org/project/langfuse/4.15.6/#files) · [PyPI · 4.16.0 · 2026-09-30](https://pypi.org/project/langfuse/4.16.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `opentelemetry-api 1.33.1` as a boundary case. It satisfies the specifier in `langfuse 4.15.6` and falls outside the one in 4.16.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `opentelemetry-api` used with `langfuse 4.16.0` meet both `<2,>=1.33.1` and `<2,>=1.45.0`? Which constraint could block a rollback?
