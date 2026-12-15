---
title: "ultralytics 8.4.0 · BboxLoss.forward adds the named parameter imgsz"
description: "It’s on the nameplate now. Did your old code ever pass it? BboxLoss.forward names imgsz explicitly in ultralytics 8.4.0. The 8.3.253 signature leaves it off the list."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/ultralytics/8.4.0/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？BboxLoss.forward 在 ultralytics 8.4.0 明列了 imgsz，8.3.253 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 8.3.253 with 8.4.0

Compare the signature of `ultralytics.utils.loss.BboxLoss.forward` in 8.3.253 and 8.4.0. Start with the arguments your application passes by name.

- New named parameters · `imgsz`, `stride`
- New names without a default · `imgsz`, `stride`

## Inspect both wheels

The comparison uses `ultralytics-8.3.253-py3-none-any.whl` and `ultralytics-8.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.3.253-py3-none-any.whl" "ultralytics.utils.loss.BboxLoss.forward"
python inspect_ai_wheel.py "ultralytics-8.4.0-py3-none-any.whl" "ultralytics.utils.loss.BboxLoss.forward"
```

[PyPI · 8.3.253 · 2026-01-13](https://pypi.org/project/ultralytics/8.3.253/#files) · [PyPI · 8.4.0 · 2026-01-14](https://pypi.org/project/ultralytics/8.4.0/#files)

## A regression check for your project

Find a call to `forward` in your tests that worked with 8.3.253. Bind its arguments against the 8.4.0 signature. Record where `imgsz` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `ultralytics.utils.loss.BboxLoss.forward` that omits `imgsz`. The 8.3.253 signature did not require it, but 8.4.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `ultralytics.utils.loss.BboxLoss.forward`? What test would tell you whether it still controls `imgsz` after the move from 8.3.253 to 8.4.0?
