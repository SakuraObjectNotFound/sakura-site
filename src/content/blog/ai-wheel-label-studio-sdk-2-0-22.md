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
---

## What changed in the distributions

The definition of `label_studio_sdk.prompts.client.PromptsClient.subset_tasks` shows the following differences.

- New named parameters · `alignment_class`, `alignment_from_name`, `alignment_outcome`, `model_version`, `output_class`, `output_from_name`, `prediction_version_ids`

## How to check the evidence

The comparison uses `label_studio_sdk-2.0.21-py3-none-any.whl` and `label_studio_sdk-2.0.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.21-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
python inspect_ai_wheel.py "label_studio_sdk-2.0.22-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.subset_tasks"
```

[PyPI · 2.0.21 · 2026-05-04](https://pypi.org/project/label-studio-sdk/2.0.21/#files) · [PyPI · 2.0.22 · 2026-05-12](https://pypi.org/project/label-studio-sdk/2.0.22/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `alignment_class` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?
