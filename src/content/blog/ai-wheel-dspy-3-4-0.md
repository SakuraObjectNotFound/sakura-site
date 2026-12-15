---
title: "dspy 3.4.0 · BaseLM.acall drops the named parameter request"
description: "From dspy 3.3.1 to 3.4.0, BaseLM.acall drops request from its explicit parameter list. The signature dropped a name. Did the wrapper get the memo?"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/dspy/3.4.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "dspy 3.3.1 → 3.4.0，BaseLM.acall 不再显式列出 request。签名划掉一个名字，包装层收到消息了吗？"
updatedDate: 2026-12-12
---

## Comparing 3.3.1 with 3.4.0

Compare the signature of `dspy.clients.base_lm.BaseLM.acall` in 3.3.1 and 3.4.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `request`

## Inspect both wheels

The comparison uses `dspy-3.3.1-py3-none-any.whl` and `dspy-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.3.1-py3-none-any.whl" "dspy.clients.base_lm.BaseLM.acall"
python inspect_ai_wheel.py "dspy-3.4.0-py3-none-any.whl" "dspy.clients.base_lm.BaseLM.acall"
```

[PyPI · 3.3.1 · 2026-08-21](https://pypi.org/project/dspy/3.3.1/#files) · [PyPI · 3.4.0 · 2026-09-25](https://pypi.org/project/dspy/3.4.0/#files)

## A regression check for your project

Search your call sites for `request`. Trace one value through the wrapper down to `acall`. Test the call with the same input on 3.3.1 and 3.4.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

For `dspy 3.4.0`, I would search configuration dictionaries for `request`. The signature of `dspy.clients.base_lm.BaseLM.acall` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `request` go when you replay a call to `acall` against 3.4.0? Check the wrapper as well as the function signature.
