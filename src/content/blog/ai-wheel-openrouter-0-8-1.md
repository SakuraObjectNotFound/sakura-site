---
title: "openrouter 0.8.1 · Credits.create_coinbase_charge drops the named parameter security"
description: "Comparing the 0.8.0 and 0.8.1 Python distributions reveals a change to Credits.create_coinbase_charge. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/openrouter/0.8.1/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openrouter 的 0.8.0 和 0.8.1 两份 Python 发行文件，Credits.create_coinbase_charge 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.8.0 with 0.8.1

Compare the signature of `openrouter.credits.Credits.create_coinbase_charge` in 0.8.0 and 0.8.1. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `security`, `amount`, `sender`, `chain_id`
- Names formerly required in the definition · `security`, `amount`, `sender`, `chain_id`

## Inspect both wheels

The comparison uses `openrouter-0.8.0-py3-none-any.whl` and `openrouter-0.8.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
python inspect_ai_wheel.py "openrouter-0.8.1-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
```

[PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files) · [PyPI · 0.8.1 · 2026-04-02](https://pypi.org/project/openrouter/0.8.1/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

For `openrouter 0.8.1`, I would search configuration dictionaries for `security`. The signature of `openrouter.credits.Credits.create_coinbase_charge` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `openrouter.credits.Credits.create_coinbase_charge`? What test would tell you whether it still controls `security` after the move from 0.8.0 to 0.8.1?
