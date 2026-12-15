---
title: "cohere 6.0.0 · FinetuningClient.update_finetuned_model drops the named parameter status"
description: "From cohere 5.21.1 to 6.0.0, FinetuningClient.update_finetuned_model drops status from its explicit parameter list. Pause before pasting that example. One old friend has moved out of the parentheses."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/cohere/6.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "cohere 5.21.1 → 6.0.0，FinetuningClient.update_finetuned_model 不再显式列出 status。旧示例先别一键复制，括号里有位老朋友搬走了。"
updatedDate: 2026-12-12
---

## Comparing 5.21.1 with 6.0.0

Compare the signature of `cohere.finetuning.client.FinetuningClient.update_finetuned_model` in 5.21.1 and 6.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `status`

## Inspect both wheels

The comparison uses `cohere-5.21.1-py3-none-any.whl` and `cohere-6.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-5.21.1-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
python inspect_ai_wheel.py "cohere-6.0.0-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
```

[PyPI · 5.21.1 · 2026-03-26](https://pypi.org/project/cohere/5.21.1/#files) · [PyPI · 6.0.0 · 2026-04-08](https://pypi.org/project/cohere/6.0.0/#files)

## A regression check for your project

Search your call sites for `status`. Trace one value through the wrapper down to `update_finetuned_model`. Test the call with the same input on 5.21.1 and 6.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-04/)

## Reflections

For `cohere 6.0.0`, I would search configuration dictionaries for `status`. The signature of `cohere.finetuning.client.FinetuningClient.update_finetuned_model` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `status` go when you replay a call to `update_finetuned_model` against 6.0.0? Check the wrapper as well as the function signature.
