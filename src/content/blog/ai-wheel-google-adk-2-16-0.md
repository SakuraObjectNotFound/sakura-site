---
title: "google-adk 2.16.0 · google-genai in the dependency manifest"
description: "Compare the google-adk manifests for 2.15.1 and 2.16.0 to see how google-genai affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/google-adk/2.16.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 2.15.1 与 2.16.0 的发行元数据，检查 google-genai 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.15.1 with 2.16.0

Find `google-genai` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.15.1 and 2.16.0. A dependency can also arrive through another package.

| Release | Declaration for google-genai |
|---|---|
| 2.15.1 | `<3,>=2.34` |
| 2.16.0 | `<4,>=2.34` |

## Inspect both wheels

The comparison uses `google_adk-2.15.1-py3-none-any.whl` and `google_adk-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-2.15.1-py3-none-any.whl"
python inspect_ai_wheel.py "google_adk-2.16.0-py3-none-any.whl"
```

[PyPI · 2.15.1 · 2026-11-25](https://pypi.org/project/google-adk/2.15.1/#files) · [PyPI · 2.16.0 · 2026-12-03](https://pypi.org/project/google-adk/2.16.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `google-genai 3` as a boundary case. It satisfies the specifier in `google-adk 2.16.0` and falls outside the one in 2.15.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `google-genai` used with `google-adk 2.16.0` meet both `<3,>=2.34` and `<4,>=2.34`? Which constraint could block a rollback?
