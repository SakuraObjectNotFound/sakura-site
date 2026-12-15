---
title: "timm 1.0.23 · muon.muon adds the named parameter scale_eps"
description: "muon.muon names scale_eps explicitly in timm 1.0.23. The 1.0.22 signature leaves it off the list. Another named slot. Does your call actually need to fill it?"
pubDate: 2026-01-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-05", "source": "https://pypi.org/project/timm/1.0.23/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "muon.muon 在 timm 1.0.23 明列了 scale_eps，1.0.22 的签名没列这一项。签名变长了一点，调用时要不要多写一项？"
updatedDate: 2026-12-12
---

## Comparing 1.0.22 with 1.0.23

Compare the signature of `timm.optim.muon.muon` in 1.0.22 and 1.0.23. Start with the arguments your application passes by name.

- New named parameters · `scale_eps`
- New names without a default · `scale_eps`

## Inspect both wheels

The comparison uses `timm-1.0.22-py3-none-any.whl` and `timm-1.0.23-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.22-py3-none-any.whl" "timm.optim.muon.muon"
python inspect_ai_wheel.py "timm-1.0.23-py3-none-any.whl" "timm.optim.muon.muon"
```

[PyPI · 1.0.22 · 2025-11-05](https://pypi.org/project/timm/1.0.22/#files) · [PyPI · 1.0.23 · 2026-01-05](https://pypi.org/project/timm/1.0.23/#files)

## A regression check for your project

Find a call to `muon` in your tests that worked with 1.0.22. Bind its arguments against the 1.0.23 signature. Record where `scale_eps` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would keep one call to `timm.optim.muon.muon` that omits `scale_eps`. The 1.0.22 signature did not require it, but 1.0.23 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `scale_eps`? What should happen if it reaches `muon` without that value?
