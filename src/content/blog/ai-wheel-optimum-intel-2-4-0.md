---
title: "optimum-intel 2.4.0 · Qwen3DFlashDecoderLayer.forward adds the named parameter block_tap_masks"
description: "Comparing the 2.3.0 and 2.4.0 Python distributions reveals a change to Qwen3DFlashDecoderLayer.forward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/optimum-intel/2.4.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-intel 的 2.3.0 和 2.4.0 两份 Python 发行文件，Qwen3DFlashDecoderLayer.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.3.0 with 2.4.0

Compare the signature of `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` in 2.3.0 and 2.4.0. Start with the arguments your application passes by name.

- New named parameters · `block_tap_masks`

## Inspect both wheels

The comparison uses `optimum_intel-2.3.0-py3-none-any.whl` and `optimum_intel-2.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_intel-2.3.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
python inspect_ai_wheel.py "optimum_intel-2.4.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
```

[PyPI · 2.3.0 · 2026-11-30](https://pypi.org/project/optimum-intel/2.3.0/#files) · [PyPI · 2.4.0 · 2026-12-09](https://pypi.org/project/optimum-intel/2.4.0/#files)

## A regression check for your project

Take a working 2.3.0 call to `forward` and repeat it on 2.4.0 with the same arguments. Then pass `block_tap_masks` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.4.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `block_tap_masks` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `forward` use when you omit `block_tap_masks` in 2.4.0? Which observable result would you compare with 2.3.0?
