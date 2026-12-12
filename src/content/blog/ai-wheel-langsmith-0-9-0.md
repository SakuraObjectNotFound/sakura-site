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
---

## What changed in the distributions

The inspected source contains a definition for `langsmith.anonymizer.create_secret_anonymizer` in 0.9.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `extra_rules`, `max_depth`

## How to check the evidence

The comparison uses `langsmith-0.8.18-py3-none-any.whl` and `langsmith-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.8.18-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
python inspect_ai_wheel.py "langsmith-0.9.0-py3-none-any.whl" "langsmith.anonymizer.create_secret_anonymizer"
```

[PyPI · 0.8.18 · 2026-06-19](https://pypi.org/project/langsmith/0.8.18/#files) · [PyPI · 0.9.0 · 2026-06-22](https://pypi.org/project/langsmith/0.9.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `create_secret_anonymizer` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to anonymizer.create_secret_anonymizer before release?
