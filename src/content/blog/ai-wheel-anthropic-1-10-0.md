---
title: "anthropic 1.10.0 · SyncPageCursor.has_next_page appears in the wheel"
description: "A comparison of anthropic 1.9.0 and 1.10.0 locates a change at SyncPageCursor.has_next_page. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/anthropic/1.10.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 anthropic 1.9.0 与 1.10.0 的 Python 源文件，本次记录定位到 SyncPageCursor.has_next_page。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `anthropic.pagination.SyncPageCursor.has_next_page` in 1.10.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `anthropic-1.9.0-py3-none-any.whl` and `anthropic-1.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-1.9.0-py3-none-any.whl" "anthropic.pagination.SyncPageCursor.has_next_page"
python inspect_ai_wheel.py "anthropic-1.10.0-py3-none-any.whl" "anthropic.pagination.SyncPageCursor.has_next_page"
```

[PyPI · 1.9.0 · 2026-09-28](https://pypi.org/project/anthropic/1.9.0/#files) · [PyPI · 1.10.0 · 2026-09-30](https://pypi.org/project/anthropic/1.10.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `has_next_page` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

When page two is empty, which signal tells the caller to stop?
