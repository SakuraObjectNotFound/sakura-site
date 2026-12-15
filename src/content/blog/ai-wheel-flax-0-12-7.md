---
title: "flax 0.12.7 · graphlib.merge adds the named parameter graphdef_or_graphstate"
description: "flax 0.12.7 adds graphdef_or_graphstate to the named parameters of graphlib.merge compared with 0.12.6. This name now answers roll call in the signature."
pubDate: 2026-04-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-22", "source": "https://pypi.org/project/flax/0.12.7/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "flax 0.12.6 → 0.12.7，graphlib.merge 新增显式参数 graphdef_or_graphstate。这个名字终于能在签名里点到了。"
updatedDate: 2026-12-12
---

## Comparing 0.12.6 with 0.12.7

Compare the signature of `flax.nnx.graphlib.merge` in 0.12.6 and 0.12.7. Start with the arguments your application passes by name.

- New named parameters · `graphdef_or_graphstate`, `recreate_variables`
- Names found only in the earlier definition · `graphdef`, `state`
- New names without a default · `graphdef_or_graphstate`
- Names formerly required in the definition · `graphdef`, `state`

## Inspect both wheels

The comparison uses `flax-0.12.6-py3-none-any.whl` and `flax-0.12.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.6-py3-none-any.whl" "flax.nnx.graphlib.merge"
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.merge"
```

[PyPI · 0.12.6 · 2026-03-20](https://pypi.org/project/flax/0.12.6/#files) · [PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files)

## A regression check for your project

Find a call to `merge` in your tests that worked with 0.12.6. Bind its arguments against the 0.12.7 signature. Record where `graphdef_or_graphstate` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`flax.nnx.graphlib.merge` requires `graphdef_or_graphstate` in 0.12.7. The name `graphdef` from 0.12.6 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `flax.nnx.graphlib.merge`? What test would tell you whether it still controls `graphdef_or_graphstate` after the move from 0.12.6 to 0.12.7?
