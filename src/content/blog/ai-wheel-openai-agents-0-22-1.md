---
title: "openai-agents 0.22.1 · pty_output.collect_pty_output adds the named parameter poll_output"
description: "Comparing the 0.22.0 and 0.22.1 Python distributions reveals a change to pty_output.collect_pty_output. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-08", "source": "https://pypi.org/project/openai-agents/0.22.1/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.22.0 和 0.22.1 两份 Python 发行文件，pty_output.collect_pty_output 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.22.0 with 0.22.1

Compare the signature of `agents.sandbox.session.pty_output.collect_pty_output` in 0.22.0 and 0.22.1. Start with the arguments your application passes by name.

- New named parameters · `poll_output`, `settle_output`, `wait_for_output`

## Inspect both wheels

The comparison uses `openai_agents-0.22.0-py3-none-any.whl` and `openai_agents-0.22.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.22.0-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
python inspect_ai_wheel.py "openai_agents-0.22.1-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
```

[PyPI · 0.22.0 · 2026-08-19](https://pypi.org/project/openai-agents/0.22.0/#files) · [PyPI · 0.22.1 · 2026-09-08](https://pypi.org/project/openai-agents/0.22.1/#files)

## A regression check for your project

Take a working 0.22.0 call to `collect_pty_output` and repeat it on 0.22.1 with the same arguments. Then pass `poll_output` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.22.1.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `poll_output` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `collect_pty_output` use when you omit `poll_output` in 0.22.1? Which observable result would you compare with 0.22.0?
