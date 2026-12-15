---
title: "langsmith 0.8.0 · Client.pull_prompt adds the named parameter dangerously_pull_public_prompt"
description: "Is your wrapper still reading the old script? Compare Client.pull_prompt in langsmith 0.7.38 and 0.8.0. The newer signature names dangerously_pull_public_prompt explicitly."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/langsmith/0.8.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 langsmith 0.7.38 升到 0.8.0，dangerously_pull_public_prompt 出现在 Client.pull_prompt 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.7.38 with 0.8.0

Compare the signature of `langsmith.client.Client.pull_prompt` in 0.7.38 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `dangerously_pull_public_prompt`

## Inspect both wheels

The comparison uses `langsmith-0.7.38-py3-none-any.whl` and `langsmith-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.7.38-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
python inspect_ai_wheel.py "langsmith-0.8.0-py3-none-any.whl" "langsmith.client.Client.pull_prompt"
```

[PyPI · 0.7.38 · 2026-04-29](https://pypi.org/project/langsmith/0.7.38/#files) · [PyPI · 0.8.0 · 2026-04-30](https://pypi.org/project/langsmith/0.8.0/#files)

## A regression check for your project

Take a working 0.7.38 call to `pull_prompt` and repeat it on 0.8.0 with the same arguments. Then pass `dangerously_pull_public_prompt` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.8.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`langsmith.client.Client.pull_prompt` gained `dangerously_pull_public_prompt` with a default in 0.8.0. I would first replay the call used in 0.7.38, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `pull_prompt` use when you omit `dangerously_pull_public_prompt` in 0.8.0? Which observable result would you compare with 0.7.38?
