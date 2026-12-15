---
title: "optimum-habana 1.21.0 · misc.speed_metrics adds the named parameter end_time"
description: "Compare misc.speed_metrics in optimum-habana 1.20.0 and 1.21.0. The newer signature names end_time explicitly. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/optimum-habana/1.21.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 optimum-habana 1.20.0 升到 1.21.0，end_time 出现在 misc.speed_metrics 的显式形参里。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 1.20.0 with 1.21.0

Compare the signature of `optimum.habana.utils.misc.speed_metrics` in 1.20.0 and 1.21.0. Start with the arguments your application passes by name.

- New named parameters · `end_time`
- New names without a default · `end_time`

## Inspect both wheels

The comparison uses `optimum_habana-1.20.0-py3-none-any.whl` and `optimum_habana-1.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
python inspect_ai_wheel.py "optimum_habana-1.21.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
```

[PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files) · [PyPI · 1.21.0 · 2026-04-16](https://pypi.org/project/optimum-habana/1.21.0/#files)

## A regression check for your project

Find a call to `speed_metrics` in your tests that worked with 1.20.0. Bind its arguments against the 1.21.0 signature. Record where `end_time` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would keep one call to `optimum.habana.utils.misc.speed_metrics` that omits `end_time`. The 1.20.0 signature did not require it, but 1.21.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `end_time`? What should happen if it reaches `speed_metrics` without that value?
