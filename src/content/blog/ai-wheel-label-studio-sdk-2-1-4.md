---
title: "label-studio-sdk 2.1.4 · hs_backends.run_hs_backend adds the named parameter surface"
description: "Comparing the 2.1.3 and 2.1.4 Python distributions reveals a change to hs_backends.run_hs_backend. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/label-studio-sdk/2.1.4/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.1.3 和 2.1.4 两份 Python 发行文件，hs_backends.run_hs_backend 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `label_studio_sdk.converter.hs_backends.run_hs_backend` shows the following differences.

- New named parameters · `surface`

## How to check the evidence

The comparison uses `label_studio_sdk-2.1.3-py3-none-any.whl` and `label_studio_sdk-2.1.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.converter.hs_backends.run_hs_backend"
python inspect_ai_wheel.py "label_studio_sdk-2.1.4-py3-none-any.whl" "label_studio_sdk.converter.hs_backends.run_hs_backend"
```

[PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files) · [PyPI · 2.1.4 · 2026-11-05](https://pypi.org/project/label-studio-sdk/2.1.4/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `surface` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
