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

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
```

[PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files) · [PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files)

## A regression check for your project

Take a working 2.1.2 call to `create` and repeat it on 2.1.3 with the same arguments. Then pass `annotator_column_access_grant` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.3.

[This month in AI](/ai/month/2026-10/)

## Reflections

`label_studio_sdk.projects.client.ProjectsClient.create` gained `annotator_column_access_grant` with a default in 2.1.3. I would first replay the call used in 2.1.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `label_studio_sdk.projects.client.ProjectsClient.create`? What test would tell you whether it still controls `annotator_column_access_grant` after the move from 2.1.2 to 2.1.3?
