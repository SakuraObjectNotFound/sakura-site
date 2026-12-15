---
title: "albucore 0.1.6 · weighted.multiply_add_numkong appears in the wheel"
description: "Found the name. Now read the signatures on the guest book. albucore 0.1.6 defines weighted.multiply_add_numkong. The same path in 0.1.5 has no matching definition."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/albucore/0.1.6/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "名字找到了，接着看看签名里写了谁。albucore 0.1.5 → 0.1.6，新版源码里找到了 weighted.multiply_add_numkong，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 0.1.5 with 0.1.6

The inspected source contains a definition for `albucore.weighted.multiply_add_numkong` in 0.1.6. The corresponding path in the other wheel has no matching definition.

Named parameters: `img`, `factor`, `value`

Parameters with no declared default include `img`, `factor`, `value`.

## Inspect both wheels

The comparison uses `albucore-0.1.5-py3-none-any.whl` and `albucore-0.1.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.1.5-py3-none-any.whl" "albucore.weighted.multiply_add_numkong"
python inspect_ai_wheel.py "albucore-0.1.6-py3-none-any.whl" "albucore.weighted.multiply_add_numkong"
```

[PyPI · 0.1.5 · 2026-04-07](https://pypi.org/project/albucore/0.1.5/#files) · [PyPI · 0.1.6 · 2026-04-29](https://pypi.org/project/albucore/0.1.6/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

The 0.1.6 source contains a synchronous definition for `albucore.weighted.multiply_add_numkong`. The scan found none at that path in 0.1.5. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.1.5 and 0.1.6, where should it check whether `multiply_add_numkong` is available?
