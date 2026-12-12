---
title: "timm 1.0.23 · muon.muon adds the named parameter scale_eps"
description: "Comparing the 1.0.22 and 1.0.23 Python distributions reveals a change to muon.muon. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/timm/1.0.23/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.22 和 1.0.23 两份 Python 发行文件，muon.muon 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.22 with 1.0.23

Compare the signature of `timm.optim.muon.muon` in 1.0.22 and 1.0.23. Start with the arguments your application passes by name.

- New named parameters · `scale_eps`
- New names without a default · `scale_eps`

## Inspect both wheels

The comparison uses `timm-1.0.22-py3-none-any.whl` and `timm-1.0.23-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.22-py3-none-any.whl" "timm.optim.muon.muon"
python inspect_ai_wheel.py "timm-1.0.23-py3-none-any.whl" "timm.optim.muon.muon"
```

[PyPI · 1.0.22 · 2025-11-05](https://pypi.org/project/timm/1.0.22/#files) · [PyPI · 1.0.23 · 2026-01-05](https://pypi.org/project/timm/1.0.23/#files)

## A regression check for your project

Find a call to `muon` in your tests that worked with 1.0.22. Bind its arguments against the 1.0.23 signature. Record where `scale_eps` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `scale_eps` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `scale_eps`? What should happen if it reaches `muon` without that value?
