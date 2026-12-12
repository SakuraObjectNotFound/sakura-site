---
title: "agno 3.2.0 · AgentOSClient.get_session_runs adds the named parameter limit"
description: "Comparing the 3.1.12 and 3.2.0 Python distributions reveals a change to AgentOSClient.get_session_runs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-12", "source": "https://pypi.org/project/agno/3.2.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 3.1.12 和 3.2.0 两份 Python 发行文件，AgentOSClient.get_session_runs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agno.client.os.AgentOSClient.get_session_runs` shows the following differences.

- New named parameters · `limit`, `before_run_index`, `after_run_index`

## How to check the evidence

The comparison uses `agno-3.1.12-py3-none-any.whl` and `agno-3.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-3.1.12-py3-none-any.whl" "agno.client.os.AgentOSClient.get_session_runs"
python inspect_ai_wheel.py "agno-3.2.0-py3-none-any.whl" "agno.client.os.AgentOSClient.get_session_runs"
```

[PyPI · 3.1.12 · 2026-10-29](https://pypi.org/project/agno/3.1.12/#files) · [PyPI · 3.2.0 · 2026-11-12](https://pypi.org/project/agno/3.2.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `limit` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
