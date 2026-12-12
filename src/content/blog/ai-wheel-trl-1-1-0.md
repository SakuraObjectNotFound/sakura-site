---
title: "trl 1.1.0 · chat_template_utils.parse_response adds the named parameter tokenizer_or_processor"
description: "Comparing the 1.0.0 and 1.1.0 Python distributions reveals a change to chat_template_utils.parse_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-12", "source": "https://pypi.org/project/trl/1.1.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.0.0 和 1.1.0 两份 Python 发行文件，chat_template_utils.parse_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.1.0

Compare the signature of `trl.chat_template_utils.parse_response` in 1.0.0 and 1.1.0. Start with the arguments your application passes by name.

- New named parameters · `tokenizer_or_processor`
- Names found only in the earlier definition · `tokenizer`
- New names without a default · `tokenizer_or_processor`
- Names formerly required in the definition · `tokenizer`

## Inspect both wheels

The comparison uses `trl-1.0.0-py3-none-any.whl` and `trl-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-1.0.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.1.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.0.0 · 2026-03-30](https://pypi.org/project/trl/1.0.0/#files) · [PyPI · 1.1.0 · 2026-04-12](https://pypi.org/project/trl/1.1.0/#files)

## A regression check for your project

Find a call to `parse_response` in your tests that worked with 1.0.0. Bind its arguments against the 1.1.0 signature. Record where `tokenizer_or_processor` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`trl.chat_template_utils.parse_response` requires `tokenizer_or_processor` in 1.1.0. The name `tokenizer` from 1.0.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `trl.chat_template_utils.parse_response`? What test would tell you whether it still controls `tokenizer_or_processor` after the move from 1.0.0 to 1.1.0?
