---
title: "langsmith 0.11.2 · livekit.configure_livekit adds the named parameter recording_mode"
description: "Comparing the 0.11.1 and 0.11.2 Python distributions reveals a change to livekit.configure_livekit. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/langsmith/0.11.2/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.11.1 和 0.11.2 两份 Python 发行文件，livekit.configure_livekit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.11.1 with 0.11.2

Compare the signature of `langsmith.integrations.livekit.configure_livekit` in 0.11.1 and 0.11.2. Start with the arguments your application passes by name.

- New named parameters · `recording_mode`, `recording_timeout_seconds`

## Inspect both wheels

The comparison uses `langsmith-0.11.1-py3-none-any.whl` and `langsmith-0.11.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.11.1-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
python inspect_ai_wheel.py "langsmith-0.11.2-py3-none-any.whl" "langsmith.integrations.livekit.configure_livekit"
```

[PyPI · 0.11.1 · 2026-08-19](https://pypi.org/project/langsmith/0.11.1/#files) · [PyPI · 0.11.2 · 2026-08-27](https://pypi.org/project/langsmith/0.11.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`langsmith.integrations.livekit.configure_livekit` gained `recording_mode` with a default in 0.11.2. I would first replay the call used in 0.11.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `langsmith.integrations.livekit.configure_livekit`? What test would tell you whether it still controls `recording_mode` after the move from 0.11.1 to 0.11.2?
