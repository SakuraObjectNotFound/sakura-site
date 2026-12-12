---
title: "ultralytics 8.4.18 · executorch.torch2executorch appears in the wheel"
description: "A comparison of ultralytics 8.4.17 and 8.4.18 locates a change at executorch.torch2executorch. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/ultralytics/8.4.18/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 ultralytics 8.4.17 与 8.4.18 的 Python 源文件，本次记录定位到 executorch.torch2executorch。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `ultralytics.utils.export.executorch.torch2executorch` in 8.4.18. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `file`, `sample_input`, `metadata`, `prefix`

Parameters with no declared default include `model`, `file`, `sample_input`.

## How to check the evidence

The comparison uses `ultralytics-8.4.17-py3-none-any.whl` and `ultralytics-8.4.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.17-py3-none-any.whl" "ultralytics.utils.export.executorch.torch2executorch"
python inspect_ai_wheel.py "ultralytics-8.4.18-py3-none-any.whl" "ultralytics.utils.export.executorch.torch2executorch"
```

[PyPI · 8.4.17 · 2026-02-25](https://pypi.org/project/ultralytics/8.4.17/#files) · [PyPI · 8.4.18 · 2026-02-26](https://pypi.org/project/ultralytics/8.4.18/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `torch2executorch` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?
