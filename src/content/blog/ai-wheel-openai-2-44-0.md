---
title: "openai 2.44.0 · BedrockOpenAI.copy adds the named parameter provider"
description: "A quick code review puzzle. Which entry just got a name tag? openai 2.44.0 adds provider to the named parameters of BedrockOpenAI.copy compared with 2.43.0."
pubDate: 2026-06-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-24", "source": "https://pypi.org/project/openai/2.44.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？openai 2.43.0 → 2.44.0，BedrockOpenAI.copy 新增显式参数 provider。"
updatedDate: 2026-12-12
---

## Comparing 2.43.0 with 2.44.0

Compare the signature of `openai.lib.bedrock.BedrockOpenAI.copy` in 2.43.0 and 2.44.0. Start with the arguments your application passes by name.

- New named parameters · `provider`, `aws_profile`, `aws_access_key_id`, `aws_secret_access_key`, `aws_session_token`, `aws_credentials_provider`

## Inspect both wheels

The comparison uses `openai-2.43.0-py3-none-any.whl` and `openai-2.44.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai-2.43.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
python inspect_ai_wheel.py "openai-2.44.0-py3-none-any.whl" "openai.lib.bedrock.BedrockOpenAI.copy"
```

[PyPI · 2.43.0 · 2026-06-17](https://pypi.org/project/openai/2.43.0/#files) · [PyPI · 2.44.0 · 2026-06-24](https://pypi.org/project/openai/2.44.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

`openai.lib.bedrock.BedrockOpenAI.copy` gained `provider` with a default in 2.44.0. I would first replay the call used in 2.43.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `openai.lib.bedrock.BedrockOpenAI.copy`? What test would tell you whether it still controls `provider` after the move from 2.43.0 to 2.44.0?
