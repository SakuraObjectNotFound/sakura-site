---
title: "label-studio-sdk 2.0.20 · BulkClient.delete adds the named parameter all_"
description: "Comparing the 2.0.19 and 2.0.20 Python distributions reveals a change to BulkClient.delete. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-13", "source": "https://pypi.org/project/label-studio-sdk/2.0.20/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.0.19 和 2.0.20 两份 Python 发行文件，BulkClient.delete 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.19 with 2.0.20

Compare the signature of `label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete` in 2.0.19 and 2.0.20. Start with the arguments your application passes by name.

- New named parameters · `all_`, `excluded`, `ids`, `included`, `search`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.0.19-py3-none-any.whl` and `label_studio_sdk-2.0.20-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.19-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
python inspect_ai_wheel.py "label_studio_sdk-2.0.20-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
```

[PyPI · 2.0.19 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.19/#files) · [PyPI · 2.0.20 · 2026-04-13](https://pypi.org/project/label-studio-sdk/2.0.20/#files)

## A regression check for your project

Take a working 2.0.19 call to `delete` and repeat it on 2.0.20 with the same arguments. Then pass `all_` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.0.20.

[This month in AI](/ai/month/2026-04/)

## Reflections

`label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete` gained `all_` with a default in 2.0.20. I would first replay the call used in 2.0.19, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete`? What test would tell you whether it still controls `all_` after the move from 2.0.19 to 2.0.20?
