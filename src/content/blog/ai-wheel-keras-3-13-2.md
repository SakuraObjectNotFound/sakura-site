---
title: "keras 3.13.2 · TFSMLayer.from_config appears in the wheel"
description: "Check the address before putting this name on speed dial. keras 3.13.2 defines TFSMLayer.from_config. The same path in 3.13.1 has no matching definition."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/keras/3.13.2/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。keras 3.13.1 → 3.13.2，新版源码里找到了 TFSMLayer.from_config，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 3.13.1 with 3.13.2

The inspected source contains a definition for `keras.src.export.tfsm_layer.TFSMLayer.from_config` in 3.13.2. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`, `custom_objects`, `safe_mode`

Parameters with no declared default include `config`.

## Inspect both wheels

The comparison uses `keras-3.13.1-py3-none-any.whl` and `keras-3.13.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras-3.13.1-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
python inspect_ai_wheel.py "keras-3.13.2-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
```

[PyPI · 3.13.1 · 2026-01-14](https://pypi.org/project/keras/3.13.1/#files) · [PyPI · 3.13.2 · 2026-01-30](https://pypi.org/project/keras/3.13.2/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_config`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 3.13.2 source contains a synchronous definition for `keras.src.export.tfsm_layer.TFSMLayer.from_config`. The scan found none at that path in 3.13.1. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.13.1 and 3.13.2, where should it check whether `from_config` is available?
