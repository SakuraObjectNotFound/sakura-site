---
title: "timm 1.0.27 · naflexvit.batch_patchify adds the named parameter channels_last"
description: "Zoom past the package name and into the signature to spot this one. timm 1.0.27 adds channels_last to the named parameters of naflexvit.batch_patchify compared with 1.0.26."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/timm/1.0.27/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。timm 1.0.26 → 1.0.27，naflexvit.batch_patchify 新增显式参数 channels_last。"
updatedDate: 2026-12-12
---

## Comparing 1.0.26 with 1.0.27

Compare the signature of `timm.models.naflexvit.batch_patchify` in 1.0.26 and 1.0.27. Start with the arguments your application passes by name.

- New named parameters · `channels_last`

## Inspect both wheels

The comparison uses `timm-1.0.26-py3-none-any.whl` and `timm-1.0.27-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.26-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
python inspect_ai_wheel.py "timm-1.0.27-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
```

[PyPI · 1.0.26 · 2026-03-23](https://pypi.org/project/timm/1.0.26/#files) · [PyPI · 1.0.27 · 2026-05-08](https://pypi.org/project/timm/1.0.27/#files)

## A regression check for your project

Take a working 1.0.26 call to `batch_patchify` and repeat it on 1.0.27 with the same arguments. Then pass `channels_last` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.27.

[This month in AI](/ai/month/2026-05/)

## Reflections

`timm.models.naflexvit.batch_patchify` gained `channels_last` with a default in 1.0.27. I would first replay the call used in 1.0.26, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `batch_patchify` use when you omit `channels_last` in 1.0.27? Which observable result would you compare with 1.0.26?
