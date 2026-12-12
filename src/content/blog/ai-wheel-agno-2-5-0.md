---
title: "agno 2.5.0 · AgentOSClient.delete_session adds the named parameter user_id"
description: "Comparing the 2.4.8 and 2.5.0 Python distributions reveals a change to AgentOSClient.delete_session. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/agno/2.5.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.4.8 和 2.5.0 两份 Python 发行文件，AgentOSClient.delete_session 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.4.8 with 2.5.0

Compare the signature of `agno.client.os.AgentOSClient.delete_session` in 2.4.8 and 2.5.0. Start with the arguments your application passes by name.

- New named parameters · `user_id`

## Inspect both wheels

The comparison uses `agno-2.4.8-py3-none-any.whl` and `agno-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.4.8-py3-none-any.whl" "agno.client.os.AgentOSClient.delete_session"
python inspect_ai_wheel.py "agno-2.5.0-py3-none-any.whl" "agno.client.os.AgentOSClient.delete_session"
```

[PyPI · 2.4.8 · 2026-02-03](https://pypi.org/project/agno/2.4.8/#files) · [PyPI · 2.5.0 · 2026-02-12](https://pypi.org/project/agno/2.5.0/#files)

## A regression check for your project

Take a working 2.4.8 call to `delete_session` and repeat it on 2.5.0 with the same arguments. Then pass `user_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `user_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `delete_session` use when you omit `user_id` in 2.5.0? Which observable result would you compare with 2.4.8?
