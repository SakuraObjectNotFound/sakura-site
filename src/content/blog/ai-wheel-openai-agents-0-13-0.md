---
title: "openai-agents 0.13.0 · Converter.items_to_messages adds the named parameter base_url"
description: "Take a before-and-after photo of the parameter list. This name stands out. Compare Converter.items_to_messages in openai-agents 0.12.5 and 0.13.0. The newer signature names base_url explicitly."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/openai-agents/0.13.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。从 openai-agents 0.12.5 升到 0.13.0，base_url 出现在 Converter.items_to_messages 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.12.5 with 0.13.0

Compare the signature of `agents.models.chatcmpl_converter.Converter.items_to_messages` in 0.12.5 and 0.13.0. Start with the arguments your application passes by name.

- New named parameters · `base_url`, `should_replay_reasoning_content`

## Inspect both wheels

The comparison uses `openai_agents-0.12.5-py3-none-any.whl` and `openai_agents-0.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.12.5-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
python inspect_ai_wheel.py "openai_agents-0.13.0-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
```

[PyPI · 0.12.5 · 2026-03-19](https://pypi.org/project/openai-agents/0.12.5/#files) · [PyPI · 0.13.0 · 2026-03-23](https://pypi.org/project/openai-agents/0.13.0/#files)

## A regression check for your project

Take a working 0.12.5 call to `items_to_messages` and repeat it on 0.13.0 with the same arguments. Then pass `base_url` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.13.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`agents.models.chatcmpl_converter.Converter.items_to_messages` gained `base_url` with a default in 0.13.0. I would first replay the call used in 0.12.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agents.models.chatcmpl_converter.Converter.items_to_messages`? What test would tell you whether it still controls `base_url` after the move from 0.12.5 to 0.13.0?
