---
title: "trl 1.4.0 · chat_template_utils.parse_response adds the named parameter tokenizer"
description: "Give your editor’s completion list a second look. chat_template_utils.parse_response names tokenizer explicitly in trl 1.4.0. The 1.3.0 signature leaves it off the list."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/trl/1.4.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "编辑器的补全名单可以多看一眼了。chat_template_utils.parse_response 在 trl 1.4.0 明列了 tokenizer，1.3.0 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "trl-1.3.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.4.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.3.0 · 2026-04-26](https://pypi.org/project/trl/1.3.0/#files) · [PyPI · 1.4.0 · 2026-05-08](https://pypi.org/project/trl/1.4.0/#files)

## A regression check for your project

Find a call to `parse_response` in your tests that worked with 1.3.0. Bind its arguments against the 1.4.0 signature. Record where `tokenizer` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

`trl.chat_template_utils.parse_response` requires `tokenizer` in 1.4.0. The name `processing_class` from 1.3.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `trl.chat_template_utils.parse_response`? What test would tell you whether it still controls `tokenizer` after the move from 1.3.0 to 1.4.0?
