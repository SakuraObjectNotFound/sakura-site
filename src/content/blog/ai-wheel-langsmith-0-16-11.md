---
title: "langsmith 0.16.11 · DataPlanesResource.create adds the named parameter custom_hostname"
description: "Take a before-and-after photo of the parameter list. This name stands out. Compare DataPlanesResource.create in langsmith 0.16.10 and 0.16.11. The newer signature names custom_hostname explicitly."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langsmith/0.16.11/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。从 langsmith 0.16.10 升到 0.16.11，custom_hostname 出现在 DataPlanesResource.create 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.16.10 with 0.16.11

Compare the signature of `langsmith.resources.data_planes.DataPlanesResource.create` in 0.16.10 and 0.16.11. Start with the arguments your application passes by name.

- New named parameters · `custom_hostname`

## Inspect both wheels

The comparison uses `langsmith-0.16.10-py3-none-any.whl` and `langsmith-0.16.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langsmith-0.16.10-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
python inspect_ai_wheel.py "langsmith-0.16.11-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
```

[PyPI · 0.16.10 · 2026-12-08](https://pypi.org/project/langsmith/0.16.10/#files) · [PyPI · 0.16.11 · 2026-12-10](https://pypi.org/project/langsmith/0.16.11/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

`langsmith.resources.data_planes.DataPlanesResource.create` gained `custom_hostname` with a default in 0.16.11. I would first replay the call used in 0.16.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create` use when you omit `custom_hostname` in 0.16.11? Which observable result would you compare with 0.16.10?
