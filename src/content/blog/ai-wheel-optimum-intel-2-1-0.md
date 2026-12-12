---
title: "optimum-intel 2.1.0 · model_configs.get_vlm_text_generation_config adds the named parameter task"
description: "Comparing the 2.0.0 and 2.1.0 Python distributions reveals a change to model_configs.get_vlm_text_generation_config. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-05", "source": "https://pypi.org/project/optimum-intel/2.1.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-intel 的 2.0.0 和 2.1.0 两份 Python 发行文件，model_configs.get_vlm_text_generation_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.0 with 2.1.0

Compare the signature of `optimum.exporters.openvino.model_configs.get_vlm_text_generation_config` in 2.0.0 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `task`, `min_transformers_version`, `max_transformers_version`

## Inspect both wheels

The comparison uses `optimum_intel-2.0.0-py3-none-any.whl` and `optimum_intel-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.exporters.openvino.model_configs.get_vlm_text_generation_config"
python inspect_ai_wheel.py "optimum_intel-2.1.0-py3-none-any.whl" "optimum.exporters.openvino.model_configs.get_vlm_text_generation_config"
```

[PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files) · [PyPI · 2.1.0 · 2026-08-05](https://pypi.org/project/optimum-intel/2.1.0/#files)

## A regression check for your project

Take a working 2.0.0 call to `get_vlm_text_generation_config` and repeat it on 2.1.0 with the same arguments. Then pass `task` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `task` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_vlm_text_generation_config` use when you omit `task` in 2.1.0? Which observable result would you compare with 2.0.0?
