---
title: "google-adk 2.15.0 · interactions_utils.generate_content_via_interactions adds the named parameter exclude_runtime_tag"
description: "Comparing the 2.14.1 and 2.15.0 Python distributions reveals a change to interactions_utils.generate_content_via_interactions. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/google-adk/2.15.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 2.14.1 和 2.15.0 两份 Python 发行文件，interactions_utils.generate_content_via_interactions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.14.1 with 2.15.0

Compare the signature of `google.adk.models.interactions_utils.generate_content_via_interactions` in 2.14.1 and 2.15.0. Start with the arguments your application passes by name.

- New named parameters · `exclude_runtime_tag`

## Inspect both wheels

The comparison uses `google_adk-2.14.1-py3-none-any.whl` and `google_adk-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-2.14.1-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
python inspect_ai_wheel.py "google_adk-2.15.0-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
```

[PyPI · 2.14.1 · 2026-11-12](https://pypi.org/project/google-adk/2.14.1/#files) · [PyPI · 2.15.0 · 2026-11-20](https://pypi.org/project/google-adk/2.15.0/#files)

## A regression check for your project

Take a working 2.14.1 call to `generate_content_via_interactions` and repeat it on 2.15.0 with the same arguments. Then pass `exclude_runtime_tag` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.15.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `exclude_runtime_tag` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate_content_via_interactions` use when you omit `exclude_runtime_tag` in 2.15.0? Which observable result would you compare with 2.14.1?
