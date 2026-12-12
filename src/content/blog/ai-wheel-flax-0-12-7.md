---
title: "flax 0.12.7 · graphlib.merge adds the named parameter graphdef_or_graphstate"
description: "Comparing the 0.12.6 and 0.12.7 Python distributions reveals a change to graphlib.merge. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-22", "source": "https://pypi.org/project/flax/0.12.7/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.6 和 0.12.7 两份 Python 发行文件，graphlib.merge 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.6-py3-none-any.whl" "flax.nnx.graphlib.merge"
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.merge"
```

[PyPI · 0.12.6 · 2026-03-20](https://pypi.org/project/flax/0.12.6/#files) · [PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files)

## A regression check for your project

Find a call to `merge` in your tests that worked with 0.12.6. Bind its arguments against the 0.12.7 signature. Record where `graphdef_or_graphstate` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `graphdef_or_graphstate` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `graphdef_or_graphstate`? What should happen if it reaches `merge` without that value?
