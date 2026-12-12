---
title: "ultralytics 8.4.82 · ClassificationDataset.cache_images appears in the wheel"
description: "A comparison of ultralytics 8.4.81 and 8.4.82 locates a change at ClassificationDataset.cache_images. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/ultralytics/8.4.82/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 ultralytics 8.4.81 与 8.4.82 的 Python 源文件，本次记录定位到 ClassificationDataset.cache_images。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 8.4.81 with 8.4.82

The inspected source contains a definition for `ultralytics.data.dataset.ClassificationDataset.cache_images` in 8.4.82. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `ultralytics-8.4.81-py3-none-any.whl` and `ultralytics-8.4.82-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.81-py3-none-any.whl" "ultralytics.data.dataset.ClassificationDataset.cache_images"
python inspect_ai_wheel.py "ultralytics-8.4.82-py3-none-any.whl" "ultralytics.data.dataset.ClassificationDataset.cache_images"
```

[PyPI · 8.4.81 · 2026-06-28](https://pypi.org/project/ultralytics/8.4.81/#files) · [PyPI · 8.4.82 · 2026-06-29](https://pypi.org/project/ultralytics/8.4.82/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `cache_images`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `cache_images` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 8.4.81 and 8.4.82, where should it check whether `cache_images` is available?
