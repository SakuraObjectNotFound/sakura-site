---
title: "crewai 1.15.9 · loader.load_skill adds the named parameter activate"
description: "Comparing the 1.15.8 and 1.15.9 Python distributions reveals a change to loader.load_skill. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/crewai/1.15.9/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.15.8 和 1.15.9 两份 Python 发行文件，loader.load_skill 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.8 with 1.15.9

Compare the signature of `crewai.skills.loader.load_skill` in 1.15.8 and 1.15.9. Start with the arguments your application passes by name.

- New named parameters · `activate`

## Inspect both wheels

The comparison uses `crewai-1.15.8-py3-none-any.whl` and `crewai-1.15.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.15.8-py3-none-any.whl" "crewai.skills.loader.load_skill"
python inspect_ai_wheel.py "crewai-1.15.9-py3-none-any.whl" "crewai.skills.loader.load_skill"
```

[PyPI · 1.15.8 · 2026-07-28](https://pypi.org/project/crewai/1.15.8/#files) · [PyPI · 1.15.9 · 2026-07-30](https://pypi.org/project/crewai/1.15.9/#files)

## A regression check for your project

Take a working 1.15.8 call to `load_skill` and repeat it on 1.15.9 with the same arguments. Then pass `activate` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.9.

[This month in AI](/ai/month/2026-07/)

## Reflections

`crewai.skills.loader.load_skill` gained `activate` with a default in 1.15.9. I would first replay the call used in 1.15.8, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_skill` use when you omit `activate` in 1.15.9? Which observable result would you compare with 1.15.8?
