---
title: "cohere 7.0.0 · jsonable_encoder.encode_path_param appears in the wheel"
description: "Found the name. Now read the signatures on the guest book. cohere 7.0.0 defines jsonable_encoder.encode_path_param. The same path in 6.1.0 has no matching definition."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/cohere/7.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "名字找到了，接着看看签名里写了谁。cohere 6.1.0 → 7.0.0，新版源码里找到了 jsonable_encoder.encode_path_param，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 6.1.0 with 7.0.0

The inspected source contains a definition for `cohere.core.jsonable_encoder.encode_path_param` in 7.0.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `obj`

Parameters with no declared default include `obj`.

## Inspect both wheels

The comparison uses `cohere-6.1.0-py3-none-any.whl` and `cohere-7.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-6.1.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
python inspect_ai_wheel.py "cohere-7.0.0-py3-none-any.whl" "cohere.core.jsonable_encoder.encode_path_param"
```

[PyPI · 6.1.0 · 2026-04-10](https://pypi.org/project/cohere/6.1.0/#files) · [PyPI · 7.0.0 · 2026-05-22](https://pypi.org/project/cohere/7.0.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `encode_path_param`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 7.0.0 source contains a synchronous definition for `cohere.core.jsonable_encoder.encode_path_param`. The scan found none at that path in 6.1.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 6.1.0 and 7.0.0, where should it check whether `encode_path_param` is available?
