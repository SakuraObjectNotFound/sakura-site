---
title: "label-studio-sdk 2.1.3 · ProjectsClient.create adds the named parameter annotator_column_access_grant"
description: "Comparing the 2.1.2 and 2.1.3 Python distributions reveals a change to ProjectsClient.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/label-studio-sdk/2.1.3/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.1.2 和 2.1.3 两份 Python 发行文件，ProjectsClient.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.1.2 with 2.1.3

Compare the signature of `label_studio_sdk.projects.client.ProjectsClient.create` in 2.1.2 and 2.1.3. Start with the arguments your application passes by name.

- New named parameters · `annotator_column_access_grant`, `annotator_column_access_revoke`, `reviewer_column_access_grant`, `reviewer_column_access_revoke`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.1.2-py3-none-any.whl` and `label_studio_sdk-2.1.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
```

[PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files) · [PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files)

## A regression check for your project

Take a working 2.1.2 call to `create` and repeat it on 2.1.3 with the same arguments. Then pass `annotator_column_access_grant` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.3.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `annotator_column_access_grant` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `annotator_column_access_grant` in 2.1.3? Which observable result would you compare with 2.1.2?
