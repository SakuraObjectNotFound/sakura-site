---
title: "optimum-intel 2.4.0 · Qwen3DFlashDecoderLayer.forward adds the named parameter block_tap_masks"
description: "Qwen3DFlashDecoderLayer.forward names block_tap_masks explicitly in optimum-intel 2.4.0. The 2.3.0 signature leaves it off the list. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/optimum-intel/2.4.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "Qwen3DFlashDecoderLayer.forward 在 optimum-intel 2.4.0 明列了 block_tap_masks，2.3.0 的签名没列这一项。签名多了位来客，先别急着给它填值。"
updatedDate: 2026-12-12
---

## Comparing 2.3.0 with 2.4.0

Compare the signature of `optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` in 2.3.0 and 2.4.0. Start with the arguments your application passes by name.

- New named parameters · `block_tap_masks`

## Inspect both wheels

The comparison uses `optimum_intel-2.3.0-py3-none-any.whl` and `optimum_intel-2.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_intel-2.3.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
python inspect_ai_wheel.py "optimum_intel-2.4.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward"
```

[PyPI · 2.3.0 · 2026-11-30](https://pypi.org/project/optimum-intel/2.3.0/#files) · [PyPI · 2.4.0 · 2026-12-09](https://pypi.org/project/optimum-intel/2.4.0/#files)

## A regression check for your project

Take a working 2.3.0 call to `forward` and repeat it on 2.4.0 with the same arguments. Then pass `block_tap_masks` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.4.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`optimum.exporters.openvino.model_patcher.Qwen3DFlashDecoderLayer.forward` gained `block_tap_masks` with a default in 2.4.0. I would first replay the call used in 2.3.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `forward` use when you omit `block_tap_masks` in 2.4.0? Which observable result would you compare with 2.3.0?
