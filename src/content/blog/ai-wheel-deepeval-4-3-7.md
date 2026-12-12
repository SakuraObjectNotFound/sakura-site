---
title: "deepeval 4.3.7 · analysis.frame_samples appears in the wheel"
description: "A comparison of deepeval 4.3.6 and 4.3.7 locates a change at analysis.frame_samples. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/deepeval/4.3.7/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 deepeval 4.3.6 与 4.3.7 的 Python 源文件，本次记录定位到 analysis.frame_samples。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.3.6 with 4.3.7

The inspected source contains a definition for `deepeval.metrics.voice.utils.analysis.frame_samples` in 4.3.7. The corresponding path in the other wheel has no matching definition.

Named parameters: `samples`, `sample_rate`, `frame_ms`

Parameters with no declared default include `samples`, `sample_rate`.

## Inspect both wheels

The comparison uses `deepeval-4.3.6-py3-none-any.whl` and `deepeval-4.3.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.3.6-py3-none-any.whl" "deepeval.metrics.voice.utils.analysis.frame_samples"
python inspect_ai_wheel.py "deepeval-4.3.7-py3-none-any.whl" "deepeval.metrics.voice.utils.analysis.frame_samples"
```

[PyPI · 4.3.6 · 2026-11-25](https://pypi.org/project/deepeval/4.3.6/#files) · [PyPI · 4.3.7 · 2026-12-01](https://pypi.org/project/deepeval/4.3.7/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `frame_samples`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `frame_samples` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 4.3.6 and 4.3.7, where should it check whether `frame_samples` is available?
