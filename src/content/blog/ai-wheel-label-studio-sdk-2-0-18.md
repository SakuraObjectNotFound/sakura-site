---
title: "label-studio-sdk 2.0.18 · TasksClient.create_event adds the named parameter annotation_draft_id"
description: "Before copying the new example, ask the old wheel if it knows the name. label-studio-sdk 2.0.18 adds annotation_draft_id to the named parameters of TasksClient.create_event compared with 2.0.17."
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/label-studio-sdk/2.0.18/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。label-studio-sdk 2.0.17 → 2.0.18，TasksClient.create_event 新增显式参数 annotation_draft_id。"
updatedDate: 2026-12-12
---

## Comparing 2.0.17 with 2.0.18

Compare the signature of `label_studio_sdk.tasks.client.TasksClient.create_event` in 2.0.17 and 2.0.18. Start with the arguments your application passes by name.

- New named parameters · `annotation_draft_id`
- Names found only in the earlier definition · `annotation_draft`

## Inspect both wheels

The comparison uses `label_studio_sdk-2.0.17-py3-none-any.whl` and `label_studio_sdk-2.0.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.17-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.0.18-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.0.17 · 2026-01-23](https://pypi.org/project/label-studio-sdk/2.0.17/#files) · [PyPI · 2.0.18 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.18/#files)

## A regression check for your project

Search your call sites for `annotation_draft`. Trace one value through the wrapper down to `create_event`. Test the call with the same input on 2.0.17 and 2.0.18, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

For `label-studio-sdk 2.0.18`, I would search configuration dictionaries for `annotation_draft`. The signature of `label_studio_sdk.tasks.client.TasksClient.create_event` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `label_studio_sdk.tasks.client.TasksClient.create_event`? What test would tell you whether it still controls `annotation_draft` after the move from 2.0.17 to 2.0.18?
