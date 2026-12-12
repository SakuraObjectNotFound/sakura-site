---
title: "ultralytics 8.4.43 · utils.convert_ndjson_to_yolo_if_needed appears in the wheel"
description: "A comparison of ultralytics 8.4.42 and 8.4.43 locates a change at utils.convert_ndjson_to_yolo_if_needed. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-28", "source": "https://pypi.org/project/ultralytics/8.4.43/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 ultralytics 8.4.42 与 8.4.43 的 Python 源文件，本次记录定位到 utils.convert_ndjson_to_yolo_if_needed。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 8.4.42 with 8.4.43

The inspected source contains a definition for `ultralytics.data.utils.convert_ndjson_to_yolo_if_needed` in 8.4.43. The corresponding path in the other wheel has no matching definition.

Named parameters: `data`

Parameters with no declared default include `data`.

## Inspect both wheels

The comparison uses `ultralytics-8.4.42-py3-none-any.whl` and `ultralytics-8.4.43-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.42-py3-none-any.whl" "ultralytics.data.utils.convert_ndjson_to_yolo_if_needed"
python inspect_ai_wheel.py "ultralytics-8.4.43-py3-none-any.whl" "ultralytics.data.utils.convert_ndjson_to_yolo_if_needed"
```

[PyPI · 8.4.42 · 2026-04-27](https://pypi.org/project/ultralytics/8.4.42/#files) · [PyPI · 8.4.43 · 2026-04-28](https://pypi.org/project/ultralytics/8.4.43/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `convert_ndjson_to_yolo_if_needed`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 8.4.43 source contains a synchronous definition for `ultralytics.data.utils.convert_ndjson_to_yolo_if_needed`. The scan found none at that path in 8.4.42. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 8.4.42 and 8.4.43, where should it check whether `convert_ndjson_to_yolo_if_needed` is available?
