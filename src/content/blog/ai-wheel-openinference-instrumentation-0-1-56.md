---
title: "openinference-instrumentation 0.1.56 · TraceConfig.mask adds the named parameter externalize"
description: "A new face on the parameter list. Can your wrapper pass it through? openinference-instrumentation 0.1.56 adds externalize to the named parameters of TraceConfig.mask compared with 0.1.55."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/openinference-instrumentation/0.1.56/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。openinference-instrumentation 0.1.55 → 0.1.56，TraceConfig.mask 新增显式参数 externalize。"
updatedDate: 2026-12-12
---

## Comparing 0.1.55 with 0.1.56

Compare the signature of `openinference.instrumentation.config.TraceConfig.mask` in 0.1.55 and 0.1.56. Start with the arguments your application passes by name.

- New named parameters · `externalize`

## Inspect both wheels

The comparison uses `openinference_instrumentation-0.1.55-py3-none-any.whl` and `openinference_instrumentation-0.1.56-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.55-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.56-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
```

[PyPI · 0.1.55 · 2026-07-30](https://pypi.org/project/openinference-instrumentation/0.1.55/#files) · [PyPI · 0.1.56 · 2026-07-31](https://pypi.org/project/openinference-instrumentation/0.1.56/#files)

## A regression check for your project

Take a working 0.1.55 call to `mask` and repeat it on 0.1.56 with the same arguments. Then pass `externalize` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.1.56.

[This month in AI](/ai/month/2026-07/)

## Reflections

`openinference.instrumentation.config.TraceConfig.mask` gained `externalize` with a default in 0.1.56. I would first replay the call used in 0.1.55, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `mask` use when you omit `externalize` in 0.1.56? Which observable result would you compare with 0.1.55?
