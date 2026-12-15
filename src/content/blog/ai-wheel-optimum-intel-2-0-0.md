---
title: "optimum-intel 2.0.0 · accelerator_utils.openvino_infer_framework_load_model adds the named parameter model_classes"
description: "optimum-intel 2.0.0 adds model_classes to the named parameters of accelerator_utils.openvino_infer_framework_load_model compared with 1.27.0. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/optimum-intel/2.0.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "optimum-intel 1.27.0 → 2.0.0，accelerator_utils.openvino_infer_framework_load_model 新增显式参数 model_classes。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 1.27.0 with 2.0.0

Compare the signature of `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` in 1.27.0 and 2.0.0. Start with the arguments your application passes by name.

- New named parameters · `model_classes`, `framework`

## Inspect both wheels

The comparison uses `optimum_intel-1.27.0-py3-none-any.whl` and `optimum_intel-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_intel-1.27.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
python inspect_ai_wheel.py "optimum_intel-2.0.0-py3-none-any.whl" "optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model"
```

[PyPI · 1.27.0 · 2025-12-23](https://pypi.org/project/optimum-intel/1.27.0/#files) · [PyPI · 2.0.0 · 2026-06-10](https://pypi.org/project/optimum-intel/2.0.0/#files)

## A regression check for your project

Take a working 1.27.0 call to `openvino_infer_framework_load_model` and repeat it on 2.0.0 with the same arguments. Then pass `model_classes` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model` gained `model_classes` with a default in 2.0.0. I would first replay the call used in 1.27.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `optimum.intel.pipelines.accelerator_utils.openvino_infer_framework_load_model`? What test would tell you whether it still controls `model_classes` after the move from 1.27.0 to 2.0.0?
