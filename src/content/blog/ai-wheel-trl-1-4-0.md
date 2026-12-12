---
title: "trl 1.4.0 · chat_template_utils.parse_response adds the named parameter tokenizer"
description: "Comparing the 1.3.0 and 1.4.0 Python distributions reveals a change to chat_template_utils.parse_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/trl/1.4.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.3.0 和 1.4.0 两份 Python 发行文件，chat_template_utils.parse_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.3.0 with 1.4.0

Compare the signature of `trl.chat_template_utils.parse_response` in 1.3.0 and 1.4.0. Start with the arguments your application passes by name.

- New named parameters · `tokenizer`
- Names found only in the earlier definition · `processing_class`
- New names without a default · `tokenizer`
- Names formerly required in the definition · `processing_class`

## Inspect both wheels

The comparison uses `trl-1.3.0-py3-none-any.whl` and `trl-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.3.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.4.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.3.0 · 2026-04-26](https://pypi.org/project/trl/1.3.0/#files) · [PyPI · 1.4.0 · 2026-05-08](https://pypi.org/project/trl/1.4.0/#files)

## A regression check for your project

Find a call to `parse_response` in your tests that worked with 1.3.0. Bind its arguments against the 1.4.0 signature. Record where `tokenizer` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `tokenizer` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `tokenizer`? What should happen if it reaches `parse_response` without that value?
