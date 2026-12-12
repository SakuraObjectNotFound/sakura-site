---
title: "keras 3.13.2 · TFSMLayer.from_config appears in the wheel"
description: "A comparison of keras 3.13.1 and 3.13.2 locates a change at TFSMLayer.from_config. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/keras/3.13.2/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 keras 3.13.1 与 3.13.2 的 Python 源文件，本次记录定位到 TFSMLayer.from_config。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 3.13.1 with 3.13.2

The inspected source contains a definition for `keras.src.export.tfsm_layer.TFSMLayer.from_config` in 3.13.2. The corresponding path in the other wheel has no matching definition.

Named parameters: `config`, `custom_objects`, `safe_mode`

Parameters with no declared default include `config`.

## Inspect both wheels

The comparison uses `keras-3.13.1-py3-none-any.whl` and `keras-3.13.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras-3.13.1-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
python inspect_ai_wheel.py "keras-3.13.2-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
```

[PyPI · 3.13.1 · 2026-01-14](https://pypi.org/project/keras/3.13.1/#files) · [PyPI · 3.13.2 · 2026-01-30](https://pypi.org/project/keras/3.13.2/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `from_config`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `from_config` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 3.13.1 and 3.13.2, where should it check whether `from_config` is available?
