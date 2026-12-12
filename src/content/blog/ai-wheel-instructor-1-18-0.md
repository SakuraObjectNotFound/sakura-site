---
title: "instructor 1.18.0 · BatchProcessor.create_batch_from_messages adds the named parameter custom_ids"
description: "Comparing the 1.17.0 and 1.18.0 Python distributions reveals a change to BatchProcessor.create_batch_from_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/instructor/1.18.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 的 1.17.0 和 1.18.0 两份 Python 发行文件，BatchProcessor.create_batch_from_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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
