---
title: "optimum-habana 1.21.0 · misc.speed_metrics adds the named parameter end_time"
description: "Comparing the 1.20.0 and 1.21.0 Python distributions reveals a change to misc.speed_metrics. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/optimum-habana/1.21.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-habana 的 1.20.0 和 1.21.0 两份 Python 发行文件，misc.speed_metrics 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.20.0 with 1.21.0

Compare the signature of `optimum.habana.utils.misc.speed_metrics` in 1.20.0 and 1.21.0. Start with the arguments your application passes by name.

- New named parameters · `end_time`
- New names without a default · `end_time`

## Inspect both wheels

The comparison uses `optimum_habana-1.20.0-py3-none-any.whl` and `optimum_habana-1.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
python inspect_ai_wheel.py "optimum_habana-1.21.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
```

[PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files) · [PyPI · 1.21.0 · 2026-04-16](https://pypi.org/project/optimum-habana/1.21.0/#files)

## A regression check for your project

Find a call to `speed_metrics` in your tests that worked with 1.20.0. Bind its arguments against the 1.21.0 signature. Record where `end_time` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `end_time` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `end_time`? What should happen if it reaches `speed_metrics` without that value?
