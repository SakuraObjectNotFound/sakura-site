---
title: "google-adk 2.6.0 · interactions_utils.convert_interaction_event_to_llm_response adds the named parameter state"
description: "Comparing the 1.36.2 and 2.6.0 Python distributions reveals a change to interactions_utils.convert_interaction_event_to_llm_response. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/google-adk/2.6.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.36.2 和 2.6.0 两份 Python 发行文件，interactions_utils.convert_interaction_event_to_llm_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.36.2 with 2.6.0

Compare the signature of `google.adk.models.interactions_utils.convert_interaction_event_to_llm_response` in 1.36.2 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `state`
- Names found only in the earlier definition · `aggregated_parts`
- New names without a default · `state`
- Names formerly required in the definition · `aggregated_parts`

## Inspect both wheels

The comparison uses `google_adk-1.36.2-py3-none-any.whl` and `google_adk-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.36.2-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
python inspect_ai_wheel.py "google_adk-2.6.0-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
```

[PyPI · 1.36.2 · 2026-07-21](https://pypi.org/project/google-adk/1.36.2/#files) · [PyPI · 2.6.0 · 2026-07-30](https://pypi.org/project/google-adk/2.6.0/#files)

## A regression check for your project

Find a call to `convert_interaction_event_to_llm_response` in your tests that worked with 1.36.2. Bind its arguments against the 2.6.0 signature. Record where `state` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `state` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `state`? What should happen if it reaches `convert_interaction_event_to_llm_response` without that value?
