---
title: "comet-ml 3.58.0 · trial_save_logger.log_checkpoint appears in the wheel"
description: "A comparison of comet-ml 3.57.4 and 3.58.0 locates a change at trial_save_logger.log_checkpoint. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/comet-ml/3.58.0/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 comet-ml 3.57.4 与 3.58.0 的 Python 源文件，本次记录定位到 trial_save_logger.log_checkpoint。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `comet_ml.integration.ray.trial_save_logger.log_checkpoint` in 3.58.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `experiment`, `name`, `directory`

Parameters with no declared default include `experiment`, `name`, `directory`.

## How to check the evidence

The comparison uses `comet_ml-3.57.4-py3-none-any.whl` and `comet_ml-3.58.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
```

[PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files) · [PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `log_checkpoint` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?
