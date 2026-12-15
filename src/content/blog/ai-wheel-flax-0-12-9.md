---
title: "flax 0.12.9 · GetVariable.abstract_eval drops the named parameter has_qdd"
description: "From flax 0.12.8 to 0.12.9, GetVariable.abstract_eval drops has_qdd from its explicit parameter list. The signature dropped a name. Did the wrapper get the memo?"
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/flax/0.12.9/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "flax 0.12.8 → 0.12.9，GetVariable.abstract_eval 不再显式列出 has_qdd。签名划掉一个名字，包装层收到消息了吗？"
updatedDate: 2026-12-12
---

## Comparing 0.12.8 with 0.12.9

Compare the signature of `flax.nnx.variablelib.GetVariable.abstract_eval` in 0.12.8 and 0.12.9. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `has_qdd`
- Names formerly required in the definition · `has_qdd`

## Inspect both wheels

The comparison uses `flax-0.12.8-py3-none-any.whl` and `flax-0.12.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.8-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.abstract_eval"
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.abstract_eval"
```

[PyPI · 0.12.8 · 2026-07-20](https://pypi.org/project/flax/0.12.8/#files) · [PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files)

## A regression check for your project

Search your call sites for `has_qdd`. Trace one value through the wrapper down to `abstract_eval`. Test the call with the same input on 0.12.8 and 0.12.9, and check where each version consumes that value.

[This month in AI](/ai/month/2026-08/)

## Reflections

For `flax 0.12.9`, I would search configuration dictionaries for `has_qdd`. The signature of `flax.nnx.variablelib.GetVariable.abstract_eval` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `has_qdd` go when you replay a call to `abstract_eval` against 0.12.9? Check the wrapper as well as the function signature.
