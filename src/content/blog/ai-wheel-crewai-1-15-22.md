---
title: "crewai 1.15.22 · utils.prompt_user_for_trace_viewing adds the named parameter sharing"
description: "Give that old call a checkup against the new parameter list. utils.prompt_user_for_trace_viewing names sharing explicitly in crewai 1.15.22. The 1.15.21 signature leaves it off the list."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/crewai/1.15.22/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。utils.prompt_user_for_trace_viewing 在 crewai 1.15.22 明列了 sharing，1.15.21 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.15.21 with 1.15.22

Compare the signature of `crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing` in 1.15.21 and 1.15.22. Start with the arguments your application passes by name.

- New named parameters · `sharing`

## Inspect both wheels

The comparison uses `crewai-1.15.21-py3-none-any.whl` and `crewai-1.15.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.15.21-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
python inspect_ai_wheel.py "crewai-1.15.22-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
```

[PyPI · 1.15.21 · 2026-09-09](https://pypi.org/project/crewai/1.15.21/#files) · [PyPI · 1.15.22 · 2026-09-16](https://pypi.org/project/crewai/1.15.22/#files)

## A regression check for your project

Take a working 1.15.21 call to `prompt_user_for_trace_viewing` and repeat it on 1.15.22 with the same arguments. Then pass `sharing` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.22.

[This month in AI](/ai/month/2026-09/)

## Reflections

`crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing` gained `sharing` with a default in 1.15.22. I would first replay the call used in 1.15.21, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `prompt_user_for_trace_viewing` use when you omit `sharing` in 1.15.22? Which observable result would you compare with 1.15.21?
