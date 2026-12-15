---
title: "instructor 1.18.0 · BatchProcessor.create_batch_from_messages adds the named parameter custom_ids"
description: "Pairing old code with new docs? Circle this name. Compare BatchProcessor.create_batch_from_messages in instructor 1.17.0 and 1.18.0. The newer signature names custom_ids explicitly."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/instructor/1.18.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。从 instructor 1.17.0 升到 1.18.0，custom_ids 出现在 BatchProcessor.create_batch_from_messages 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.17.0 with 1.18.0

Compare the signature of `instructor.batch.processor.BatchProcessor.create_batch_from_messages` in 1.17.0 and 1.18.0. Start with the arguments your application passes by name.

- New named parameters · `custom_ids`, `strict`

## Inspect both wheels

The comparison uses `instructor-1.17.0-py3-none-any.whl` and `instructor-1.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "instructor-1.17.0-py3-none-any.whl" "instructor.batch.processor.BatchProcessor.create_batch_from_messages"
python inspect_ai_wheel.py "instructor-1.18.0-py3-none-any.whl" "instructor.batch.processor.BatchProcessor.create_batch_from_messages"
```

[PyPI · 1.17.0 · 2026-09-09](https://pypi.org/project/instructor/1.17.0/#files) · [PyPI · 1.18.0 · 2026-11-26](https://pypi.org/project/instructor/1.18.0/#files)

## A regression check for your project

Take a working 1.17.0 call to `create_batch_from_messages` and repeat it on 1.18.0 with the same arguments. Then pass `custom_ids` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.18.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`instructor.batch.processor.BatchProcessor.create_batch_from_messages` gained `custom_ids` with a default in 1.18.0. I would first replay the call used in 1.17.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `instructor.batch.processor.BatchProcessor.create_batch_from_messages`? What test would tell you whether it still controls `custom_ids` after the move from 1.17.0 to 1.18.0?
