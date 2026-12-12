---
title: "dashscope 1.25.10 · SessionManager.reset appears in the wheel"
description: "A comparison of dashscope 1.25.9 and 1.25.10 locates a change at SessionManager.reset. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/dashscope/1.25.10/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 dashscope 1.25.9 与 1.25.10 的 Python 源文件，本次记录定位到 SessionManager.reset。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `dashscope.common.session_manager.SessionManager.reset` in 1.25.10. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `dashscope-1.25.9-py3-none-any.whl` and `dashscope-1.25.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.25.9-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
python inspect_ai_wheel.py "dashscope-1.25.10-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
```

[PyPI · 1.25.9 · 2026-01-21](https://pypi.org/project/dashscope/1.25.9/#files) · [PyPI · 1.25.10 · 2026-01-29](https://pypi.org/project/dashscope/1.25.10/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `reset` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
