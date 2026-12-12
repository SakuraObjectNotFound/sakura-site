---
title: "label-studio-sdk 2.0.22 · PromptsClient.subset_tasks adds the named parameter alignment_class"
description: "Comparing the 2.0.21 and 2.0.22 Python distributions reveals a change to PromptsClient.subset_tasks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/label-studio-sdk/2.0.22/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.0.21 和 2.0.22 两份 Python 发行文件，PromptsClient.subset_tasks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.21 with 2.0.22

Compare the signature of `label_studio_sdk.prompts.client.PromptsClient.subset_tasks` in 2.0.21 and 2.0.22. Start with the arguments your application passes by name.

- New named parameters · `alignment_class`, `alignment_from_name`, `alignment_outcome`, `model_version`, `output_class`, `output_from_name`, `prediction_version_ids`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.0.21-py3-none-any.whl` and `label_studio_sdk-2.0.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.21-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
python inspect_ai_wheel.py "label_studio_sdk-2.0.22-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
```

[PyPI · 2.0.21 · 2026-05-04](https://pypi.org/project/label-studio-sdk/2.0.21/#files) · [PyPI · 2.0.22 · 2026-05-12](https://pypi.org/project/label-studio-sdk/2.0.22/#files)

## A regression check for your project

Take a working 2.0.21 call to `subset_tasks` and repeat it on 2.0.22 with the same arguments. Then pass `alignment_class` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.22.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `alignment_class` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `subset_tasks` use when you omit `alignment_class` in 2.0.22? Which observable result would you compare with 2.0.21?
