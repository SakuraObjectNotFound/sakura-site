---
title: "langgraph 1.2.0 · func.task adds the named parameter timeout"
description: "A quick code review puzzle. Which entry just got a name tag? func.task names timeout explicitly in langgraph 1.2.0. The 1.1.10 signature leaves it off the list."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langgraph/1.2.0/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？func.task 在 langgraph 1.2.0 明列了 timeout，1.1.10 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.1.10 with 1.2.0

Compare the signature of `langgraph.func.task` in 1.1.10 and 1.2.0. Start with the arguments your application passes by name.

- New named parameters · `timeout`

## Inspect both wheels

The comparison uses `langgraph-1.1.10-py3-none-any.whl` and `langgraph-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langgraph-1.1.10-py3-none-any.whl" "langgraph.func.task"
python inspect_ai_wheel.py "langgraph-1.2.0-py3-none-any.whl" "langgraph.func.task"
```

[PyPI · 1.1.10 · 2026-04-27](https://pypi.org/project/langgraph/1.1.10/#files) · [PyPI · 1.2.0 · 2026-05-12](https://pypi.org/project/langgraph/1.2.0/#files)

## A regression check for your project

Take a working 1.1.10 call to `task` and repeat it on 1.2.0 with the same arguments. Then pass `timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`langgraph.func.task` gained `timeout` with a default in 1.2.0. I would first replay the call used in 1.1.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `task` use when you omit `timeout` in 1.2.0? Which observable result would you compare with 1.1.10?
