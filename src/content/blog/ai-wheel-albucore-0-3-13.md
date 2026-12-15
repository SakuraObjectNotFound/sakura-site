---
title: "albucore 0.3.13 · torch_backend.sqrt_uint8_torch appears in the wheel"
description: "albucore 0.3.13 defines torch_backend.sqrt_uint8_torch. The same path in 0.3.12 has no matching definition. Two roll calls at the same path. Only the new release answers."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/albucore/0.3.13/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "albucore 0.3.12 → 0.3.13，新版源码里找到了 torch_backend.sqrt_uint8_torch，旧包同一路径没有对应定义。同一路径两次点名，只有新版答了到。"
updatedDate: 2026-12-12
---

## Comparing 0.3.12 with 0.3.13

The inspected source contains a definition for `albucore.torch_backend.sqrt_uint8_torch` in 0.3.13. The corresponding path in the other wheel has no matching definition.

Named parameters: `array`, `minimum_elements`, `out`

Parameters with no declared default include `array`, `minimum_elements`.

## Inspect both wheels

The comparison uses `albucore-0.3.12-py3-none-any.whl` and `albucore-0.3.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.3.12-py3-none-any.whl" "albucore.torch_backend.sqrt_uint8_torch"
python inspect_ai_wheel.py "albucore-0.3.13-py3-none-any.whl" "albucore.torch_backend.sqrt_uint8_torch"
```

[PyPI · 0.3.12 · 2026-11-23](https://pypi.org/project/albucore/0.3.12/#files) · [PyPI · 0.3.13 · 2026-11-24](https://pypi.org/project/albucore/0.3.13/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

The 0.3.13 source contains a synchronous definition for `albucore.torch_backend.sqrt_uint8_torch`. The scan found none at that path in 0.3.12. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.3.12 and 0.3.13, where should it check whether `sqrt_uint8_torch` is available?
