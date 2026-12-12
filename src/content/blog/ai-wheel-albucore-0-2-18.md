---
title: "albucore 0.2.18 · pad3d.pad3d appears in the wheel"
description: "A comparison of albucore 0.2.16 and 0.2.18 locates a change at pad3d.pad3d. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-06", "source": "https://pypi.org/project/albucore/0.2.18/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "逐项比对 albucore 0.2.16 与 0.2.18 的 Python 源文件，本次记录定位到 pad3d.pad3d。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.2.16 with 0.2.18

The inspected source contains a definition for `albucore.pad3d.pad3d` in 0.2.18. The corresponding path in the other wheel has no matching definition.

Named parameters: `volume`, `padding`, `value`

Parameters with no declared default include `volume`, `padding`.

## Inspect both wheels

The comparison uses `albucore-0.2.16-py3-none-any.whl` and `albucore-0.2.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.2.16-py3-none-any.whl" "albucore.pad3d.pad3d"
python inspect_ai_wheel.py "albucore-0.2.18-py3-none-any.whl" "albucore.pad3d.pad3d"
```

[PyPI · 0.2.16 · 2026-08-28](https://pypi.org/project/albucore/0.2.16/#files) · [PyPI · 0.2.18 · 2026-09-06](https://pypi.org/project/albucore/0.2.18/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

The 0.2.18 source contains a synchronous definition for `albucore.pad3d.pad3d`. The scan found none at that path in 0.2.16. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.2.16 and 0.2.18, where should it check whether `pad3d` is available?
