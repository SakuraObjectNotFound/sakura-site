---
title: "openai 2.44.0 · BedrockOpenAI.copy adds the named parameter provider"
description: "Comparing the 2.43.0 and 2.44.0 Python distributions reveals a change to BedrockOpenAI.copy. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-24", "source": "https://pypi.org/project/openai/2.44.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openai 的 2.43.0 和 2.44.0 两份 Python 发行文件，BedrockOpenAI.copy 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openai.lib.bedrock.BedrockOpenAI.copy` shows the following differences.

- New named parameters · `provider`, `aws_profile`, `aws_access_key_id`, `aws_secret_access_key`, `aws_session_token`, `aws_credentials_provider`

## How to check the evidence

The comparison uses `openai-2.43.0-py3-none-any.whl` and `openai-2.44.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-2.43.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
python inspect_ai_wheel.py "openai-2.44.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
```

[PyPI · 2.43.0 · 2026-06-17](https://pypi.org/project/openai/2.43.0/#files) · [PyPI · 2.44.0 · 2026-06-24](https://pypi.org/project/openai/2.44.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `provider` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to BedrockOpenAI.copy before release?
