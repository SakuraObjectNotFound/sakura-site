---
title: "langgraph-sdk 0.3.3 · CronClient.create_for_thread adds the named parameter end_time"
description: "Two wheels on the table. Who got the extra seat? Compare CronClient.create_for_thread in langgraph-sdk 0.3.2 and 0.3.3. The newer signature names end_time explicitly."
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langgraph-sdk/0.3.3/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？从 langgraph-sdk 0.3.2 升到 0.3.3，end_time 出现在 CronClient.create_for_thread 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.3.2 with 0.3.3

Compare the signature of `langgraph_sdk.client.CronClient.create_for_thread` in 0.3.2 and 0.3.3. Start with the arguments your application passes by name.

- New named parameters · `end_time`

## Inspect both wheels

The comparison uses `langgraph_sdk-0.3.2-py3-none-any.whl` and `langgraph_sdk-0.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.2-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
python inspect_ai_wheel.py "langgraph_sdk-0.3.3-py3-none-any.whl" "langgraph_sdk.client.CronClient.create_for_thread"
```

[PyPI · 0.3.2 · 2026-01-09](https://pypi.org/project/langgraph-sdk/0.3.2/#files) · [PyPI · 0.3.3 · 2026-01-13](https://pypi.org/project/langgraph-sdk/0.3.3/#files)

## A regression check for your project

Take a working 0.3.2 call to `create_for_thread` and repeat it on 0.3.3 with the same arguments. Then pass `end_time` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.3.

[This month in AI](/ai/month/2026-01/)

## Reflections

`langgraph_sdk.client.CronClient.create_for_thread` gained `end_time` with a default in 0.3.3. I would first replay the call used in 0.3.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_for_thread` use when you omit `end_time` in 0.3.3? Which observable result would you compare with 0.3.2?
