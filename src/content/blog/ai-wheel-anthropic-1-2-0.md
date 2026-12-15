---
title: "anthropic 1.2.0 · Files.list adds the named parameter ids"
description: "Overlay both signatures and this name pops out. anthropic 1.2.0 adds ids to the named parameters of Files.list compared with 1.1.0."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/anthropic/1.2.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。anthropic 1.1.0 → 1.2.0，Files.list 新增显式参数 ids。"
updatedDate: 2026-12-12
---

## Comparing 1.1.0 with 1.2.0

Compare the signature of `anthropic.resources.beta.files.Files.list` in 1.1.0 and 1.2.0. Start with the arguments your application passes by name.

- New named parameters · `ids`, `page`
- Names found only in the earlier definition · `after_id`, `before_id`

## Inspect both wheels

The comparison uses `anthropic-1.1.0-py3-none-any.whl` and `anthropic-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "anthropic-1.1.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
python inspect_ai_wheel.py "anthropic-1.2.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
```

[PyPI · 1.1.0 · 2026-08-26](https://pypi.org/project/anthropic/1.1.0/#files) · [PyPI · 1.2.0 · 2026-08-27](https://pypi.org/project/anthropic/1.2.0/#files)

## A regression check for your project

Search your call sites for `after_id`. Trace one value through the wrapper down to `list`. Test the call with the same input on 1.1.0 and 1.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-08/)

## Reflections

For `anthropic 1.2.0`, I would search configuration dictionaries for `after_id`. The signature of `anthropic.resources.beta.files.Files.list` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `anthropic.resources.beta.files.Files.list`? What test would tell you whether it still controls `after_id` after the move from 1.1.0 to 1.2.0?
