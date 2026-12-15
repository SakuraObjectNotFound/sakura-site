---
title: "crewai 1.14.5 · human_feedback.human_feedback adds the named parameter learn_strict"
description: "Before copying the new example, ask the old wheel if it knows the name. crewai 1.14.5 adds learn_strict to the named parameters of human_feedback.human_feedback compared with 1.14.4."
pubDate: 2026-05-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-18", "source": "https://pypi.org/project/crewai/1.14.5/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。crewai 1.14.4 → 1.14.5，human_feedback.human_feedback 新增显式参数 learn_strict。"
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
