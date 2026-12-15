---
title: "arize-phoenix-client 1.29.1 · Experiments.delete adds the named parameter delete_project"
description: "A new face on the parameter list. Can your wrapper pass it through? Compare Experiments.delete in arize-phoenix-client 1.29.0 and 1.29.1. The newer signature names delete_project explicitly."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/arize-phoenix-client/1.29.1/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。从 arize-phoenix-client 1.29.0 升到 1.29.1，delete_project 出现在 Experiments.delete 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.29.0 with 1.29.1

Compare the signature of `phoenix.client.resources.experiments.Experiments.delete` in 1.29.0 and 1.29.1. Start with the arguments your application passes by name.

- New named parameters · `delete_project`

## Inspect both wheels

The comparison uses `arize_phoenix_client-1.29.0-py3-none-any.whl` and `arize_phoenix_client-1.29.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-1.29.0-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
python inspect_ai_wheel.py "arize_phoenix_client-1.29.1-py3-none-any.whl" "phoenix.client.resources.experiments.Experiments.delete"
```

[PyPI · 1.29.0 · 2026-02-13](https://pypi.org/project/arize-phoenix-client/1.29.0/#files) · [PyPI · 1.29.1 · 2026-02-24](https://pypi.org/project/arize-phoenix-client/1.29.1/#files)

## A regression check for your project

Take a working 1.29.0 call to `delete` and repeat it on 1.29.1 with the same arguments. Then pass `delete_project` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.29.1.

[This month in AI](/ai/month/2026-02/)

## Reflections

`phoenix.client.resources.experiments.Experiments.delete` gained `delete_project` with a default in 1.29.1. I would first replay the call used in 1.29.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `delete` use when you omit `delete_project` in 1.29.1? Which observable result would you compare with 1.29.0?
