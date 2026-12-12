---
title: "datasets 5.0.0 · json.parse_traces_info adds the named parameter trace_events"
description: "Comparing the 4.8.5 and 5.0.0 Python distributions reveals a change to json.parse_traces_info. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-05", "source": "https://pypi.org/project/datasets/5.0.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 datasets 的 4.8.5 和 5.0.0 两份 Python 发行文件，json.parse_traces_info 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `datasets.packaged_modules.json.json.parse_traces_info` shows the following differences.

- New named parameters · `trace_events`
- Names found only in the earlier definition · `traces`
- New names without a default · `trace_events`
- Names formerly required in the definition · `traces`

## How to check the evidence

The comparison uses `datasets-4.8.5-py3-none-any.whl` and `datasets-5.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
```

[PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files) · [PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `trace_events` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
