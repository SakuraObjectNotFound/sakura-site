---
title: "accelerate 1.14.0 · TensorBoardTracker.log_images makes this parameter optional: step"
description: "One fewer required field. Who gets a breather? With accelerate 1.13.0 → 1.14.0, TensorBoardTracker.log_images lets you omit step."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://pypi.org/project/accelerate/1.14.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "必填栏少了一项，谁松了口气？accelerate 1.13.0 → 1.14.0，TensorBoardTracker.log_images 的 step 可以省略了。"
updatedDate: 2026-12-12
---

## Comparing 1.13.0 with 1.14.0

Compare the signature of `accelerate.tracking.TensorBoardTracker.log_images` in 1.13.0 and 1.14.0. Start with the arguments your application passes by name.

- Names formerly required in the definition · `step`

## Inspect both wheels

The comparison uses `accelerate-1.13.0-py3-none-any.whl` and `accelerate-1.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.tracking.TensorBoardTracker.log_images"
```

[PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files) · [PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `log_images`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

`accelerate.tracking.TensorBoardTracker.log_images` still accepts `step` in 1.14.0, but callers can now omit it. I would replay the value used with 1.13.0 before dropping the argument to see what the default actually changes.

## A question to consider

What value does `log_images` use when you omit `step` in 1.14.0? Which observable result would you compare with 1.13.0?
