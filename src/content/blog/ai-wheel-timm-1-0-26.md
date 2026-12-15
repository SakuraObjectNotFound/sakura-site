---
title: "timm 1.0.26 · Block.forward adds the named parameter is_causal"
description: "Pairing old code with new docs? Circle this name. Compare Block.forward in timm 1.0.25 and 1.0.26. The newer signature names is_causal explicitly."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/timm/1.0.26/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。从 timm 1.0.25 升到 1.0.26，is_causal 出现在 Block.forward 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.0.25 with 1.0.26

Compare the signature of `timm.models.vision_transformer.Block.forward` in 1.0.25 and 1.0.26. Start with the arguments your application passes by name.

- New named parameters · `is_causal`

## Inspect both wheels

The comparison uses `timm-1.0.25-py3-none-any.whl` and `timm-1.0.26-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.models.vision_transformer.Block.forward"
python inspect_ai_wheel.py "timm-1.0.26-py3-none-any.whl" "timm.models.vision_transformer.Block.forward"
```

[PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files) · [PyPI · 1.0.26 · 2026-03-23](https://pypi.org/project/timm/1.0.26/#files)

## A regression check for your project

Take a working 1.0.25 call to `forward` and repeat it on 1.0.26 with the same arguments. Then pass `is_causal` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.26.

[This month in AI](/ai/month/2026-03/)

## Reflections

`timm.models.vision_transformer.Block.forward` gained `is_causal` with a default in 1.0.26. I would first replay the call used in 1.0.25, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `forward` use when you omit `is_causal` in 1.0.26? Which observable result would you compare with 1.0.25?
