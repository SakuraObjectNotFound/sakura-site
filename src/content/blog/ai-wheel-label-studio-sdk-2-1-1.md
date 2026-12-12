---
title: "label-studio-sdk 2.1.1 · S3Client.create adds the named parameter regex_filter"
description: "Comparing the 2.1.0 and 2.1.1 Python distributions reveals a change to S3Client.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-10", "source": "https://pypi.org/project/label-studio-sdk/2.1.1/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 label-studio-sdk 的 2.1.0 和 2.1.1 两份 Python 发行文件，S3Client.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.1.1

Compare the signature of `label_studio_sdk.export_storage.s3.client.S3Client.create` in 2.1.0 and 2.1.1. Start with the arguments your application passes by name.

- New named parameters · `regex_filter`, `synchronizable`, `use_blob_urls`
- New names without a default · `project`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.1.0-py3-none-any.whl` and `label_studio_sdk-2.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.export_storage.s3.client.S3Client.create"
```

[PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files) · [PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files)

## A regression check for your project

Find a call to `create` in your tests that worked with 2.1.0. Bind its arguments against the 2.1.1 signature. Record where `project` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would keep one call to `label_studio_sdk.export_storage.s3.client.S3Client.create` that omits `project`. The 2.1.0 signature did not require it, but 2.1.1 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `label_studio_sdk.export_storage.s3.client.S3Client.create`? What test would tell you whether it still controls `project` after the move from 2.1.0 to 2.1.1?
