---
title: "mistralai 2.4.7 · Chat.stream adds the named parameter reasoning_effort"
description: "Comparing the 2.4.5 and 2.4.7 Python distributions reveals a change to Chat.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://pypi.org/project/mistralai/2.4.7/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.4.5 和 2.4.7 两份 Python 发行文件，Chat.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.4.5 with 2.4.7

Compare the signature of `mistralai.gcp.client.chat.Chat.stream` in 2.4.5 and 2.4.7. Start with the arguments your application passes by name.

- New named parameters · `reasoning_effort`, `guardrails`

## Inspect both wheels

The comparison uses `mistralai-2.4.5-py3-none-any.whl` and `mistralai-2.4.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-2.4.5-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
python inspect_ai_wheel.py "mistralai-2.4.7-py3-none-any.whl" "mistralai.gcp.client.chat.Chat.stream"
```

[PyPI · 2.4.5 · 2026-05-07](https://pypi.org/project/mistralai/2.4.5/#files) · [PyPI · 2.4.7 · 2026-05-25](https://pypi.org/project/mistralai/2.4.7/#files)

## A regression check for your project

Take a working 2.4.5 call to `stream` and repeat it on 2.4.7 with the same arguments. Then pass `reasoning_effort` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.4.7.

[This month in AI](/ai/month/2026-05/)

## Reflections

`mistralai.gcp.client.chat.Chat.stream` gained `reasoning_effort` with a default in 2.4.7. I would first replay the call used in 2.4.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mistralai.gcp.client.chat.Chat.stream`? What test would tell you whether it still controls `reasoning_effort` after the move from 2.4.5 to 2.4.7?
