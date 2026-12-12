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
updatedDate: 2026-12-12
---

## Comparing 3.57.4 with 3.58.0

The inspected source contains a definition for `comet_ml.integration.ray.trial_save_logger.log_checkpoint` in 3.58.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `experiment`, `name`, `directory`

Parameters with no declared default include `experiment`, `name`, `directory`.

## Inspect both wheels

The comparison uses `comet_ml-3.57.4-py3-none-any.whl` and `comet_ml-3.58.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
```

[PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files) · [PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `log_checkpoint`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 3.58.0 source contains a synchronous definition for `comet_ml.integration.ray.trial_save_logger.log_checkpoint`. The scan found none at that path in 3.57.4. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 3.57.4 and 3.58.0, where should it check whether `log_checkpoint` is available?
