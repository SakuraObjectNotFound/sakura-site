---
title: "langgraph 1.0.9 · langgraph-prebuilt in the dependency manifest"
description: "Compare the langgraph manifests for 1.0.8 and 1.0.9 to see how langgraph-prebuilt affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/langgraph/1.0.9/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 1.0.8 与 1.0.9 的发行元数据，检查 langgraph-prebuilt 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.0.8 with 1.0.9

Find `langgraph-prebuilt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.0.8 and 1.0.9. A dependency can also arrive through another package.

| Release | Declaration for langgraph-prebuilt |
|---|---|
| 1.0.8 | `<1.1.0,>=1.0.7` |
| 1.0.9 | `<1.1.0,>=1.0.8` |

## Inspect both wheels

The comparison uses `langgraph-1.0.8-py3-none-any.whl` and `langgraph-1.0.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.0.8-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.0.9-py3-none-any.whl"
```

[PyPI · 1.0.8 · 2026-02-06](https://pypi.org/project/langgraph/1.0.8/#files) · [PyPI · 1.0.9 · 2026-02-19](https://pypi.org/project/langgraph/1.0.9/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `langgraph-prebuilt 1.0.7` as a boundary case. It satisfies the specifier in `langgraph 1.0.8` and falls outside the one in 1.0.9. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `langgraph-prebuilt` used with `langgraph 1.0.9` meet both `<1.1.0,>=1.0.7` and `<1.1.0,>=1.0.8`? Which constraint could block a rollback?
