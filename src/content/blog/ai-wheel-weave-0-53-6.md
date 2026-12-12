---
title: "weave 0.53.6 · SubAgent.record adds the named parameter input_messages"
description: "Comparing the 0.53.4 and 0.53.6 Python distributions reveals a change to SubAgent.record. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weave/0.53.6/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.53.4 和 0.53.6 两份 Python 发行文件，SubAgent.record 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `weave.conversation.conversation.SubAgent.record` shows the following differences.

- New named parameters · `input_messages`, `output_messages`, `tool_name`, `tool_call_id`, `tool_call_arguments`, `tool_call_result`

## How to check the evidence

The comparison uses `weave-0.53.4-py3-none-any.whl` and `weave-0.53.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weave-0.53.4-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
python inspect_ai_wheel.py "weave-0.53.6-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
```

[PyPI · 0.53.4 · 2026-07-30](https://pypi.org/project/weave/0.53.4/#files) · [PyPI · 0.53.6 · 2026-08-13](https://pypi.org/project/weave/0.53.6/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `input_messages` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
