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
---

## What changed in the distributions

The definition of `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` shows the following differences.

- New named parameters · `model_classes`, `framework`

## How to check the evidence

The comparison uses `optimum_intel-1.27.0-py3-none-any.whl` and `optimum_intel-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_intel-1.27.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
```

[PyPI · 1.27.0 · 2025-12-23](https://pypi.org/project/optimum-intel/1.27.0/#files) · [PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `model_classes` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?
