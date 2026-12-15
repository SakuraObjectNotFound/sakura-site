---
title: "weave 0.53.6 · SubAgent.record adds the named parameter input_messages"
description: "Pairing old code with new docs? Circle this name. weave 0.53.6 adds input_messages to the named parameters of SubAgent.record compared with 0.53.4."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/weave/0.53.6/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。weave 0.53.4 → 0.53.6，SubAgent.record 新增显式参数 input_messages。"
updatedDate: 2026-12-12
---

## Comparing 0.53.4 with 0.53.6

Compare the signature of `weave.conversation.conversation.SubAgent.record` in 0.53.4 and 0.53.6. Start with the arguments your application passes by name.

- New named parameters · `input_messages`, `output_messages`, `tool_name`, `tool_call_id`, `tool_call_arguments`, `tool_call_result`

## Inspect both wheels

The comparison uses `weave-0.53.4-py3-none-any.whl` and `weave-0.53.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.53.4-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
python inspect_ai_wheel.py "weave-0.53.6-py3-none-any.whl" "weave.conversation.conversation.SubAgent.record"
```

[PyPI · 0.53.4 · 2026-07-30](https://pypi.org/project/weave/0.53.4/#files) · [PyPI · 0.53.6 · 2026-08-13](https://pypi.org/project/weave/0.53.6/#files)

## A regression check for your project

Take a working 0.53.4 call to `record` and repeat it on 0.53.6 with the same arguments. Then pass `input_messages` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.53.6.

[This month in AI](/ai/month/2026-08/)

## Reflections

`weave.conversation.conversation.SubAgent.record` gained `input_messages` with a default in 0.53.6. I would first replay the call used in 0.53.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `weave.conversation.conversation.SubAgent.record`? What test would tell you whether it still controls `input_messages` after the move from 0.53.4 to 0.53.6?
