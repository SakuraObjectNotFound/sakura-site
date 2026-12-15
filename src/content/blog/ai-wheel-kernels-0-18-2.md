---
title: "kernels 0.18.2 · layer.kernelize_layer adds the named parameter device_index"
description: "Compare layer.kernelize_layer in kernels 0.17.3 and 0.18.2. The newer signature names device_index explicitly. Pairing old code with new docs? Circle this name."
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/kernels/0.18.2/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 kernels 0.17.3 升到 0.18.2，device_index 出现在 layer.kernelize_layer 的显式形参里。老版本和新文档同桌时，这个名字值得圈出来。"
updatedDate: 2026-12-12
---

## Comparing 0.17.3 with 0.18.2

Compare the signature of `kernels.layer.layer.kernelize_layer` in 0.17.3 and 0.18.2. Start with the arguments your application passes by name.

- New named parameters · `device_index`

## Inspect both wheels

The comparison uses `kernels-0.17.3-cp314-cp314t-win32.whl` and `kernels-0.18.2-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "kernels-0.17.3-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
python inspect_ai_wheel.py "kernels-0.18.2-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
```

[PyPI · 0.17.3 · 2026-11-03](https://pypi.org/project/kernels/0.17.3/#files) · [PyPI · 0.18.2 · 2026-11-09](https://pypi.org/project/kernels/0.18.2/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`kernels.layer.layer.kernelize_layer` gained `device_index` with a default in 0.18.2. I would first replay the call used in 0.17.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `kernelize_layer` use when you omit `device_index` in 0.18.2? Which observable result would you compare with 0.17.3?
