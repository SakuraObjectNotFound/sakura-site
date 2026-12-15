---
title: "albucore 0.2.15 · remap3d.remap3d appears in the wheel"
description: "Check the address before putting this name on speed dial. albucore 0.2.15 defines remap3d.remap3d. The same path in 0.2.14 has no matching definition."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://pypi.org/project/albucore/0.2.15/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "先认门牌，再决定要不要把它写进调用代码。albucore 0.2.14 → 0.2.15，新版源码里找到了 remap3d.remap3d，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.2.14 with 0.2.15

The inspected source contains a definition for `albucore.remap3d.remap3d` in 0.2.15. The corresponding path in the other wheel has no matching definition.

Named parameters: `volume`, `sampling_grid`, `interpolation`, `border_mode`, `border_value`

Parameters with no declared default include `volume`, `sampling_grid`.

## Inspect both wheels

The comparison uses `albucore-0.2.14-py3-none-any.whl` and `albucore-0.2.15-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.2.14-py3-none-any.whl" "albucore.remap3d.remap3d"
python inspect_ai_wheel.py "albucore-0.2.15-py3-none-any.whl" "albucore.remap3d.remap3d"
```

[PyPI · 0.2.14 · 2026-08-24](https://pypi.org/project/albucore/0.2.14/#files) · [PyPI · 0.2.15 · 2026-08-25](https://pypi.org/project/albucore/0.2.15/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

The 0.2.15 source contains a synchronous definition for `albucore.remap3d.remap3d`. The scan found none at that path in 0.2.14. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.2.14 and 0.2.15, where should it check whether `remap3d` is available?
