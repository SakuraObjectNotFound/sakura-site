---
title: "optimum-intel 2.2.0 · model_patcher.mistral3_vision_embed_forward appears in the wheel"
description: "optimum-intel 2.2.0 defines model_patcher.mistral3_vision_embed_forward. The same path in 2.1.0 has no matching definition. Spot the difference in two wheels. This time it’s a whole definition."
pubDate: 2026-09-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-17", "source": "https://pypi.org/project/optimum-intel/2.2.0/#files", "publisher": "optimum-intel · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "optimum-intel 2.1.0 → 2.2.0，新版源码里找到了 model_patcher.mistral3_vision_embed_forward，旧包同一路径没有对应定义。两份源码玩找不同，这回多了一整段定义。"
updatedDate: 2026-12-12
---

## Comparing 2.1.0 with 2.2.0

The inspected source contains a definition for `optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward` in 2.2.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `pixel_values`

Parameters with no declared default include `pixel_values`.

## Inspect both wheels

The comparison uses `optimum_intel-2.1.0-py3-none-any.whl` and `optimum_intel-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_intel-2.1.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward"
python inspect_ai_wheel.py "optimum_intel-2.2.0-py3-none-any.whl" "optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward"
```

[PyPI · 2.1.0 · 2026-08-05](https://pypi.org/project/optimum-intel/2.1.0/#files) · [PyPI · 2.2.0 · 2026-09-17](https://pypi.org/project/optimum-intel/2.2.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `mistral3_vision_embed_forward`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 2.2.0 source contains a synchronous definition for `optimum.exporters.openvino.model_patcher.mistral3_vision_embed_forward`. The scan found none at that path in 2.1.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 2.1.0 and 2.2.0, where should it check whether `mistral3_vision_embed_forward` is available?
