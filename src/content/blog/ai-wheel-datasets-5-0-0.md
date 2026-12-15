---
title: "datasets 5.0.0 · json.parse_traces_info adds the named parameter trace_events"
description: "Take a before-and-after photo of the parameter list. This name stands out. Compare json.parse_traces_info in datasets 4.8.5 and 5.0.0. The newer signature names trace_events explicitly."
pubDate: 2026-06-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-05", "source": "https://pypi.org/project/datasets/5.0.0/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。从 datasets 4.8.5 升到 5.0.0，trace_events 出现在 json.parse_traces_info 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 4.8.5 with 5.0.0

Compare the signature of `datasets.packaged_modules.json.json.parse_traces_info` in 4.8.5 and 5.0.0. Start with the arguments your application passes by name.

- New named parameters · `trace_events`
- Names found only in the earlier definition · `traces`
- New names without a default · `trace_events`
- Names formerly required in the definition · `traces`

## Inspect both wheels

The comparison uses `datasets-4.8.5-py3-none-any.whl` and `datasets-5.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
python inspect_ai_wheel.py "datasets-5.0.0-py3-none-any.whl" "datasets.packaged_modules.json.json.parse_traces_info"
```

[PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files) · [PyPI · 5.0.0 · 2026-06-05](https://pypi.org/project/datasets/5.0.0/#files)

## A regression check for your project

Find a call to `parse_traces_info` in your tests that worked with 4.8.5. Bind its arguments against the 5.0.0 signature. Record where `trace_events` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

`datasets.packaged_modules.json.json.parse_traces_info` requires `trace_events` in 5.0.0. The name `traces` from 4.8.5 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `datasets.packaged_modules.json.json.parse_traces_info`? What test would tell you whether it still controls `trace_events` after the move from 4.8.5 to 5.0.0?
