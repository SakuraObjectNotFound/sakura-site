---
title: "crewai 1.14.5 · human_feedback.human_feedback adds the named parameter learn_strict"
description: "Comparing the 1.14.4 and 1.14.5 Python distributions reveals a change to human_feedback.human_feedback. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-18", "source": "https://pypi.org/project/crewai/1.14.5/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.14.4 和 1.14.5 两份 Python 发行文件，human_feedback.human_feedback 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.14.4 with 1.14.5

Compare the signature of `crewai.flow.human_feedback.human_feedback` in 1.14.4 and 1.14.5. Start with the arguments your application passes by name.

- New named parameters · `learn_strict`

## Inspect both wheels

The comparison uses `crewai-1.14.4-py3-none-any.whl` and `crewai-1.14.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.14.4-py3-none-any.whl" "crewai.flow.human_feedback.human_feedback"
python inspect_ai_wheel.py "crewai-1.14.5-py3-none-any.whl" "crewai.flow.human_feedback.human_feedback"
```

[PyPI · 1.14.4 · 2026-04-30](https://pypi.org/project/crewai/1.14.4/#files) · [PyPI · 1.14.5 · 2026-05-18](https://pypi.org/project/crewai/1.14.5/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

`crewai.flow.human_feedback.human_feedback` gained `learn_strict` with a default in 1.14.5. I would first replay the call used in 1.14.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `human_feedback` use when you omit `learn_strict` in 1.14.5? Which observable result would you compare with 1.14.4?
