---
title: "ultralytics 8.4.113 · BaseModel.predict drops the named parameter visualize"
description: "Pause before pasting that example. One old friend has moved out of the parentheses. From ultralytics 8.4.112 to 8.4.113, BaseModel.predict drops visualize from its explicit parameter list."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/ultralytics/8.4.113/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "旧示例先别一键复制，括号里有位老朋友搬走了。ultralytics 8.4.112 → 8.4.113，BaseModel.predict 不再显式列出 visualize。"
updatedDate: 2026-12-12
---

## Comparing 8.4.112 with 8.4.113

Compare the signature of `ultralytics.nn.tasks.BaseModel.predict` in 8.4.112 and 8.4.113. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `visualize`

## Inspect both wheels

The comparison uses `ultralytics-8.4.112-py3-none-any.whl` and `ultralytics-8.4.113-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.112-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
python inspect_ai_wheel.py "ultralytics-8.4.113-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
```

[PyPI · 8.4.112 · 2026-07-29](https://pypi.org/project/ultralytics/8.4.112/#files) · [PyPI · 8.4.113 · 2026-07-30](https://pypi.org/project/ultralytics/8.4.113/#files)

## A regression check for your project

Search your call sites for `visualize`. Trace one value through the wrapper down to `predict`. Test the call with the same input on 8.4.112 and 8.4.113, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

For `ultralytics 8.4.113`, I would search configuration dictionaries for `visualize`. The signature of `ultralytics.nn.tasks.BaseModel.predict` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `visualize` go when you replay a call to `predict` against 8.4.113? Check the wrapper as well as the function signature.
