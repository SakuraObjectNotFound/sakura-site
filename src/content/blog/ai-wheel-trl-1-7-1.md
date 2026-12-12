---
title: "trl 1.7.1 · chat_template_utils.parse_response adds the named parameter prefix"
description: "Comparing the 1.7.0 and 1.7.1 Python distributions reveals a change to chat_template_utils.parse_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-04", "source": "https://pypi.org/project/trl/1.7.1/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.7.0 和 1.7.1 两份 Python 发行文件，chat_template_utils.parse_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `trl.chat_template_utils.parse_response` shows the following differences.

- New named parameters · `prefix`

## How to check the evidence

The comparison uses `trl-1.7.0-py3-none-any.whl` and `trl-1.7.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.7.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.7.1-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.7.0 · 2026-06-25](https://pypi.org/project/trl/1.7.0/#files) · [PyPI · 1.7.1 · 2026-07-04](https://pypi.org/project/trl/1.7.1/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `prefix` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?
