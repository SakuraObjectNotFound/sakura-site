---
title: "optimum-intel 2.2.0 · model_patcher.mistral3_vision_embed_forward appears in the wheel"
description: "A comparison of optimum-intel 2.1.0 and 2.2.0 locates a change at model_patcher.mistral3_vision_embed_forward. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-17", "source": "https://pypi.org/project/optimum-intel/2.2.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 optimum-intel 2.1.0 与 2.2.0 的 Python 源文件，本次记录定位到 model_patcher.mistral3_vision_embed_forward。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.2.0

The inspected source contains a definition for `optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward` in 2.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `pixel_values`

Parameters with no declared default include `pixel_values`.

## Inspect both wheels

The comparison uses `optimum_intel-2.1.0-py3-none-any.whl` and `optimum_intel-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_intel-2.1.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward"
python inspect_ai_wheel.py "optimum_intel-2.2.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward"
```

[PyPI · 2.1.0 · 2026-08-05](https://pypi.org/project/optimum-intel/2.1.0/#files) · [PyPI · 2.2.0 · 2026-09-17](https://pypi.org/project/optimum-intel/2.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `mistral3_vision_embed_forward`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `mistral3_vision_embed_forward` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.1.0 and 2.2.0, where should it check whether `mistral3_vision_embed_forward` is available?
