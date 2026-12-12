---
title: "timm 1.0.27 · naflexvit.batch_patchify adds the named parameter channels_last"
description: "Comparing the 1.0.26 and 1.0.27 Python distributions reveals a change to naflexvit.batch_patchify. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-08", "source": "https://pypi.org/project/timm/1.0.27/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.26 和 1.0.27 两份 Python 发行文件，naflexvit.batch_patchify 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.26 with 1.0.27

Compare the signature of `timm.models.naflexvit.batch_patchify` in 1.0.26 and 1.0.27. Start with the arguments your application passes by name.

- New named parameters · `channels_last`

## Inspect both wheels

The comparison uses `timm-1.0.26-py3-none-any.whl` and `timm-1.0.27-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.26-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
python inspect_ai_wheel.py "timm-1.0.27-py3-none-any.whl" "timm.models.naflexvit.batch_patchify"
```

[PyPI · 1.0.26 · 2026-03-23](https://pypi.org/project/timm/1.0.26/#files) · [PyPI · 1.0.27 · 2026-05-08](https://pypi.org/project/timm/1.0.27/#files)

## A regression check for your project

Take a working 1.0.26 call to `batch_patchify` and repeat it on 1.0.27 with the same arguments. Then pass `channels_last` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.27.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `channels_last` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `batch_patchify` use when you omit `channels_last` in 1.0.27? Which observable result would you compare with 1.0.26?
