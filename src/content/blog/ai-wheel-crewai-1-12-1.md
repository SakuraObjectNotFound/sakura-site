---
title: "crewai 1.12.1 · Memory.remember adds the named parameter root_scope"
description: "Give that old call a checkup against the new parameter list. Compare Memory.remember in crewai 1.11.1 and 1.12.1. The newer signature names root_scope explicitly."
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/crewai/1.12.1/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。从 crewai 1.11.1 升到 1.12.1，root_scope 出现在 Memory.remember 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.11.1 with 1.12.1

Compare the signature of `crewai.memory.unified_memory.Memory.remember` in 1.11.1 and 1.12.1. Start with the arguments your application passes by name.

- New named parameters · `root_scope`

## Inspect both wheels

The comparison uses `crewai-1.11.1-py3-none-any.whl` and `crewai-1.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "crewai-1.11.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
python inspect_ai_wheel.py "crewai-1.12.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
```

[PyPI · 1.11.1 · 2026-03-23](https://pypi.org/project/crewai/1.11.1/#files) · [PyPI · 1.12.1 · 2026-03-26](https://pypi.org/project/crewai/1.12.1/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

`crewai.memory.unified_memory.Memory.remember` gained `root_scope` with a default in 1.12.1. I would first replay the call used in 1.11.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `remember` use when you omit `root_scope` in 1.12.1? Which observable result would you compare with 1.11.1?
