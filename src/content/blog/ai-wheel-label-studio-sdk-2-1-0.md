---
title: "label-studio-sdk 2.1.0 · PromptsClient.compatible_projects adds the named parameter archived"
description: "Comparing the 2.0.23 and 2.1.0 Python distributions reveals a change to PromptsClient.compatible_projects. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-15", "source": "https://pypi.org/project/label-studio-sdk/2.1.0/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.0.23 和 2.1.0 两份 Python 发行文件，PromptsClient.compatible_projects 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.23 with 2.1.0

Compare the signature of `label_studio_sdk.prompts.client.PromptsClient.compatible_projects` in 2.0.23 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `archived`, `ids`, `source_interface_id`, `state`, `title`, `workspaces`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.0.23-py3-none-any.whl` and `label_studio_sdk-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.23-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.compatible_projects"
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.compatible_projects"
```

[PyPI · 2.0.23 · 2026-05-26](https://pypi.org/project/label-studio-sdk/2.0.23/#files) · [PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files)

## A regression check for your project

Take a working 2.0.23 call to `compatible_projects` and repeat it on 2.1.0 with the same arguments. Then pass `archived` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `archived` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `compatible_projects` use when you omit `archived` in 2.1.0? Which observable result would you compare with 2.0.23?
