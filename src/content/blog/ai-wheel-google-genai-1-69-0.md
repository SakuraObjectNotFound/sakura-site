---
title: "google-genai 1.69.0 · google-auth in the dependency manifest"
description: "Compare the google-genai manifests for 1.68.0 and 1.69.0 to see how google-auth affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-28", "source": "https://pypi.org/project/google-genai/1.69.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 google-genai 1.68.0 与 1.69.0 的发行元数据，检查 google-auth 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.68.0 with 1.69.0

Find `google-auth` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.68.0 and 1.69.0. A dependency can also arrive through another package.

| Release | Declaration for google-auth |
|---|---|
| 1.68.0 | `<3.0.0,>=2.47.0` |
| 1.69.0 | `<3.0.0,>=2.48.1` |

## Inspect both wheels

The comparison uses `google_genai-1.68.0-py3-none-any.whl` and `google_genai-1.69.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_genai-1.68.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.69.0-py3-none-any.whl"
```

[PyPI · 1.68.0 · 2026-03-18](https://pypi.org/project/google-genai/1.68.0/#files) · [PyPI · 1.69.0 · 2026-03-28](https://pypi.org/project/google-genai/1.69.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `google-auth 2.47.0` as a boundary case. It satisfies the specifier in `google-genai 1.68.0` and falls outside the one in 1.69.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `google-auth` used with `google-genai 1.69.0` meet both `<3.0.0,>=2.47.0` and `<3.0.0,>=2.48.1`? Which constraint could block a rollback?
