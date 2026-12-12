---
title: "scikit-learn 1.9.1 · linalg.eig appears in the wheel"
description: "A comparison of scikit-learn 1.9.0 and 1.9.1 locates a change at linalg.eig. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://pypi.org/project/scikit-learn/1.9.1/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 scikit-learn 1.9.0 与 1.9.1 的 Python 源文件，本次记录定位到 linalg.eig。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.9.0 with 1.9.1

The inspected source contains a definition for `sklearn.externals.array_api_compat.numpy.linalg.eig` in 1.9.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `x`

Parameters with no declared default include `x`.

## Inspect both wheels

The comparison uses `scikit_learn-1.9.0-cp313-cp313-win_arm64.whl` and `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.0-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
```

[PyPI · 1.9.0 · 2026-06-02](https://pypi.org/project/scikit-learn/1.9.0/#files) · [PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `eig`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `eig` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.9.0 and 1.9.1, where should it check whether `eig` is available?
