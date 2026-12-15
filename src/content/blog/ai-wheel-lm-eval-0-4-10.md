---
title: "lm-eval 0.4.10 · utils.truncate_tokens adds the named parameter side"
description: "Take a before-and-after photo of the parameter list. This name stands out. Compare utils.truncate_tokens in lm-eval 0.4.9 and 0.4.10. The newer signature names side explicitly."
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/lm-eval/0.4.10/#files", "publisher": "lm-eval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。从 lm-eval 0.4.9 升到 0.4.10，side 出现在 utils.truncate_tokens 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.4.9 with 0.4.10

Compare the signature of `lm_eval.models.utils.truncate_tokens` in 0.4.9 and 0.4.10. Start with the arguments your application passes by name.

- New named parameters · `side`
- Names found only in the earlier definition · `tokenizer`, `strategy`
- Names formerly required in the definition · `tokenizer`

## Inspect both wheels

The comparison uses `lm_eval-0.4.9-py3-none-any.whl` and `lm_eval-0.4.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "lm_eval-0.4.9-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
python inspect_ai_wheel.py "lm_eval-0.4.10-py3-none-any.whl" "lm_eval.models.utils.truncate_tokens"
```

[PyPI · 0.4.9 · 2025-06-19](https://pypi.org/project/lm-eval/0.4.9/#files) · [PyPI · 0.4.10 · 2026-01-27](https://pypi.org/project/lm-eval/0.4.10/#files)

## A regression check for your project

Search your call sites for `tokenizer`. Trace one value through the wrapper down to `truncate_tokens`. Test the call with the same input on 0.4.9 and 0.4.10, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `lm-eval 0.4.10`, I would search configuration dictionaries for `tokenizer`. The signature of `lm_eval.models.utils.truncate_tokens` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `lm_eval.models.utils.truncate_tokens`? What test would tell you whether it still controls `tokenizer` after the move from 0.4.9 to 0.4.10?
