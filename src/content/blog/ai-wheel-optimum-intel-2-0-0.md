---
title: "optimum-intel 2.0.0 · accelerator_utils.openvino_infer_framework_load_model adds the named parameter model_classes"
description: "Comparing the 1.27.0 and 2.0.0 Python distributions reveals a change to accelerator_utils.openvino_infer_framework_load_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/optimum-intel/2.0.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-intel 的 1.27.0 和 2.0.0 两份 Python 发行文件，accelerator_utils.openvino_infer_framework_load_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.27.0 with 2.0.0

Compare the signature of `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` in 1.27.0 and 2.0.0. Start with the arguments your application passes by name.

- New named parameters · `model_classes`, `framework`

## Inspect both wheels

The comparison uses `optimum_intel-1.27.0-py3-none-any.whl` and `optimum_intel-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_intel-1.27.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
```

[PyPI · 1.27.0 · 2025-12-23](https://pypi.org/project/optimum-intel/1.27.0/#files) · [PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files)

## A regression check for your project

Take a working 1.27.0 call to `openvino_infer_framework_load_model` and repeat it on 2.0.0 with the same arguments. Then pass `model_classes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `model_classes` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `openvino_infer_framework_load_model` use when you omit `model_classes` in 2.0.0? Which observable result would you compare with 1.27.0?
