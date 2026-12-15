---
title: "langchain 1.3.0 · factory.create_agent adds the named parameter transformers"
description: "Two wheels on the table. Who got the extra seat? langchain 1.3.0 adds transformers to the named parameters of factory.create_agent compared with 1.2.18."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langchain/1.3.0/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？langchain 1.2.18 → 1.3.0，factory.create_agent 新增显式参数 transformers。"
updatedDate: 2026-12-12
---

## Comparing 1.2.18 with 1.3.0

Compare the signature of `langchain.agents.factory.create_agent` in 1.2.18 and 1.3.0. Start with the arguments your application passes by name.

- New named parameters · `transformers`

## Inspect both wheels

The comparison uses `langchain-1.2.18-py3-none-any.whl` and `langchain-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain-1.2.18-py3-none-any.whl" "langchain.agents.factory.create_agent"
python inspect_ai_wheel.py "langchain-1.3.0-py3-none-any.whl" "langchain.agents.factory.create_agent"
```

[PyPI · 1.2.18 · 2026-05-08](https://pypi.org/project/langchain/1.2.18/#files) · [PyPI · 1.3.0 · 2026-05-12](https://pypi.org/project/langchain/1.3.0/#files)

## A regression check for your project

Take a working 1.2.18 call to `create_agent` and repeat it on 1.3.0 with the same arguments. Then pass `transformers` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.3.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`langchain.agents.factory.create_agent` gained `transformers` with a default in 1.3.0. I would first replay the call used in 1.2.18, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_agent` use when you omit `transformers` in 1.3.0? Which observable result would you compare with 1.2.18?
