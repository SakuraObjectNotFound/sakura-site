---
title: "langchain-core 1.2.6 · convert.tool adds the named parameter extras"
description: "A quick code review puzzle. Which entry just got a name tag? convert.tool names extras explicitly in langchain-core 1.2.6. The 0.3.81 signature leaves it off the list."
pubDate: 2026-01-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-02", "source": "https://pypi.org/project/langchain-core/1.2.6/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？convert.tool 在 langchain-core 1.2.6 明列了 extras，0.3.81 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.3.81 with 1.2.6

Compare the signature of `langchain_core.tools.convert.tool` in 0.3.81 and 1.2.6. Start with the arguments your application passes by name.

- New named parameters · `extras`

## Inspect both wheels

The comparison uses `langchain_core-0.3.81-py3-none-any.whl` and `langchain_core-1.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.81-py3-none-any.whl" "langchain_core.tools.convert.tool"
python inspect_ai_wheel.py "langchain_core-1.2.6-py3-none-any.whl" "langchain_core.tools.convert.tool"
```

[PyPI · 0.3.81 · 2025-12-23](https://pypi.org/project/langchain-core/0.3.81/#files) · [PyPI · 1.2.6 · 2026-01-02](https://pypi.org/project/langchain-core/1.2.6/#files)

## A regression check for your project

Take a working 0.3.81 call to `tool` and repeat it on 1.2.6 with the same arguments. Then pass `extras` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.6.

[This month in AI](/ai/month/2026-01/)

## Reflections

`langchain_core.tools.convert.tool` gained `extras` with a default in 1.2.6. I would first replay the call used in 0.3.81, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `tool` use when you omit `extras` in 1.2.6? Which observable result would you compare with 0.3.81?
