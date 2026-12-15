---
title: "scikit-learn 1.9.1 · linalg.eig appears in the wheel"
description: "Spot the difference in two wheels. This time it’s a whole definition. scikit-learn 1.9.1 defines linalg.eig. The same path in 1.9.0 has no matching definition."
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://pypi.org/project/scikit-learn/1.9.1/#files", "publisher": "scikit-learn · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "两份源码玩找不同，这回多了一整段定义。scikit-learn 1.9.0 → 1.9.1，新版源码里找到了 linalg.eig，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.9.0 with 1.9.1

The inspected source contains a definition for `sklearn.externals.array_api_compat.numpy.linalg.eig` in 1.9.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `x`

Parameters with no declared default include `x`.

## Inspect both wheels

The comparison uses `scikit_learn-1.9.0-cp313-cp313-win_arm64.whl` and `scikit_learn-1.9.1-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "scikit_learn-1.9.0-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
python inspect_ai_wheel.py "scikit_learn-1.9.1-cp313-cp313-win_arm64.whl" "sklearn.externals.array_api_compat.numpy.linalg.eig"
```

[PyPI · 1.9.0 · 2026-06-02](https://pypi.org/project/scikit-learn/1.9.0/#files) · [PyPI · 1.9.1 · 2026-09-10](https://pypi.org/project/scikit-learn/1.9.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `eig`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 1.9.1 source contains a synchronous definition for `sklearn.externals.array_api_compat.numpy.linalg.eig`. The scan found none at that path in 1.9.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.9.0 and 1.9.1, where should it check whether `eig` is available?
