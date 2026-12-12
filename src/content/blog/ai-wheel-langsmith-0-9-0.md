---
title: "langsmith 0.9.0 · anonymizer.create_secret_anonymizer appears in the wheel"
description: "A comparison of langsmith 0.8.18 and 0.9.0 locates a change at anonymizer.create_secret_anonymizer. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/langsmith/0.9.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 langsmith 0.8.18 与 0.9.0 的 Python 源文件，本次记录定位到 anonymizer.create_secret_anonymizer。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.8.18 with 0.9.0

The inspected source contains a definition for `langsmith.anonymizer.create_secret_anonymizer` in 0.9.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `extra_rules`, `max_depth`

## Inspect both wheels

The comparison uses `langsmith-0.8.18-py3-none-any.whl` and `langsmith-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.8.18-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
python inspect_ai_wheel.py "langsmith-0.9.0-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
```

[PyPI · 0.8.18 · 2026-06-19](https://pypi.org/project/langsmith/0.8.18/#files) · [PyPI · 0.9.0 · 2026-06-22](https://pypi.org/project/langsmith/0.9.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

The 0.9.0 source contains a synchronous definition for `langsmith.anonymizer.create_secret_anonymizer`. The scan found none at that path in 0.8.18. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.8.18 and 0.9.0, where should it check whether `create_secret_anonymizer` is available?
