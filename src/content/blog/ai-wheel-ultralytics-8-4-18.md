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
updatedDate: 2026-12-12
---

## Comparing 8.4.17 with 8.4.18

The inspected source contains a definition for `ultralytics.utils.export.executorch.torch2executorch` in 8.4.18. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `file`, `sample_input`, `metadata`, `prefix`

Parameters with no declared default include `model`, `file`, `sample_input`.

## Inspect both wheels

The comparison uses `ultralytics-8.4.17-py3-none-any.whl` and `ultralytics-8.4.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.17-py3-none-any.whl" "ultralytics.utils.export.executorch.torch2executorch"
python inspect_ai_wheel.py "ultralytics-8.4.18-py3-none-any.whl" "ultralytics.utils.export.executorch.torch2executorch"
```

[PyPI · 8.4.17 · 2026-02-25](https://pypi.org/project/ultralytics/8.4.17/#files) · [PyPI · 8.4.18 · 2026-02-26](https://pypi.org/project/ultralytics/8.4.18/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `torch2executorch`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

The 8.4.18 source contains a synchronous definition for `ultralytics.utils.export.executorch.torch2executorch`. The scan found none at that path in 8.4.17. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 8.4.17 and 8.4.18, where should it check whether `torch2executorch` is available?
