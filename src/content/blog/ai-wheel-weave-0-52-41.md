---
title: "weave 0.52.41 · session.log_turn adds the named parameter started_at"
description: "Comparing the 0.52.38 and 0.52.41 Python distributions reveals a change to session.log_turn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/weave/0.52.41/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.38 和 0.52.41 两份 Python 发行文件，session.log_turn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.session.session.log_turn` shows the following differences.

- New named parameters · `started_at`, `ended_at`, `include_content`, `continue_parent_trace`

## How to check the evidence

The comparison uses `weave-0.52.38-py3-none-any.whl` and `weave-0.52.41-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.52.38-py3-none-any.whl" "weave.session.session.log_turn"
python inspect_ai_wheel.py "weave-0.52.41-py3-none-any.whl" "weave.session.session.log_turn"
```

[PyPI · 0.52.38 · 2026-04-29](https://pypi.org/project/weave/0.52.38/#files) · [PyPI · 0.52.41 · 2026-05-19](https://pypi.org/project/weave/0.52.41/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `started_at` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
