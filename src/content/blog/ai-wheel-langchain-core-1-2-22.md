---
title: "langchain-core 1.2.22 · loading.load_prompt adds the named parameter allow_dangerous_paths"
description: "Pairing old code with new docs? Circle this name. loading.load_prompt names allow_dangerous_paths explicitly in langchain-core 1.2.22. The 1.2.21 signature leaves it off the list."
pubDate: 2026-03-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-24", "source": "https://pypi.org/project/langchain-core/1.2.22/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。loading.load_prompt 在 langchain-core 1.2.22 明列了 allow_dangerous_paths，1.2.21 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.2.21 with 1.2.22

Compare the signature of `langchain_core.prompts.loading.load_prompt` in 1.2.21 and 1.2.22. Start with the arguments your application passes by name.

- New named parameters · `allow_dangerous_paths`

## Inspect both wheels

The comparison uses `langchain_core-1.2.21-py3-none-any.whl` and `langchain_core-1.2.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain_core-1.2.21-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
python inspect_ai_wheel.py "langchain_core-1.2.22-py3-none-any.whl" "langchain_core.prompts.loading.load_prompt"
```

[PyPI · 1.2.21 · 2026-03-23](https://pypi.org/project/langchain-core/1.2.21/#files) · [PyPI · 1.2.22 · 2026-03-24](https://pypi.org/project/langchain-core/1.2.22/#files)

## A regression check for your project

Take a working 1.2.21 call to `load_prompt` and repeat it on 1.2.22 with the same arguments. Then pass `allow_dangerous_paths` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.22.

[This month in AI](/ai/month/2026-03/)

## Reflections

`langchain_core.prompts.loading.load_prompt` gained `allow_dangerous_paths` with a default in 1.2.22. I would first replay the call used in 1.2.21, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_prompt` use when you omit `allow_dangerous_paths` in 1.2.22? Which observable result would you compare with 1.2.21?
