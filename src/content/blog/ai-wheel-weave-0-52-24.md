---
title: "weave 0.52.24 · op.setup_dunder_weave_dict adds the named parameter op"
description: "op.setup_dunder_weave_dict names op explicitly in weave 0.52.24. The 0.52.23 signature leaves it off the list. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-01-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-15", "source": "https://pypi.org/project/weave/0.52.24/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "op.setup_dunder_weave_dict 在 weave 0.52.24 明列了 op，0.52.23 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 0.52.23 with 0.52.24

Compare the signature of `weave.trace.op.setup_dunder_weave_dict` in 0.52.23 and 0.52.24. Start with the arguments your application passes by name.

- New named parameters · `op`
- New names without a default · `op`

## Inspect both wheels

The comparison uses `weave-0.52.23-py3-none-any.whl` and `weave-0.52.24-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.52.23-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
python inspect_ai_wheel.py "weave-0.52.24-py3-none-any.whl" "weave.trace.op.setup_dunder_weave_dict"
```

[PyPI · 0.52.23 · 2026-01-08](https://pypi.org/project/weave/0.52.23/#files) · [PyPI · 0.52.24 · 2026-01-15](https://pypi.org/project/weave/0.52.24/#files)

## A regression check for your project

Find a call to `setup_dunder_weave_dict` in your tests that worked with 0.52.23. Bind its arguments against the 0.52.24 signature. Record where `op` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `weave.trace.op.setup_dunder_weave_dict` that omits `op`. The 0.52.23 signature did not require it, but 0.52.24 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `op`? What should happen if it reaches `setup_dunder_weave_dict` without that value?
