---
title: "ultralytics 8.4.233 · comet.on_pretrain_routine_end appears in the wheel"
description: "Found the name. Now read the signatures on the guest book. ultralytics 8.4.233 defines comet.on_pretrain_routine_end. The same path in 8.4.232 has no matching definition."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/ultralytics/8.4.233/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "名字找到了，接着看看签名里写了谁。ultralytics 8.4.232 → 8.4.233，新版源码里找到了 comet.on_pretrain_routine_end，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 8.4.232 with 8.4.233

The inspected source contains a definition for `ultralytics.utils.callbacks.comet.on_pretrain_routine_end` in 8.4.233. The corresponding path in the other wheel has no matching definition.

Named parameters: `trainer`

Parameters with no declared default include `trainer`.

## Inspect both wheels

The comparison uses `ultralytics-8.4.232-py3-none-any.whl` and `ultralytics-8.4.233-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.232-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
python inspect_ai_wheel.py "ultralytics-8.4.233-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
```

[PyPI · 8.4.232 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.232/#files) · [PyPI · 8.4.233 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.233/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `on_pretrain_routine_end`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

The 8.4.233 source contains a synchronous definition for `ultralytics.utils.callbacks.comet.on_pretrain_routine_end`. The scan found none at that path in 8.4.232. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 8.4.232 and 8.4.233, where should it check whether `on_pretrain_routine_end` is available?
