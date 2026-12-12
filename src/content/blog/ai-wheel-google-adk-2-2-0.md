---
title: "google-adk 2.2.0 · interactions_utils.build_interactions_request_log adds the named parameter input_steps"
description: "Comparing the 1.34.3 and 2.2.0 Python distributions reveals a change to interactions_utils.build_interactions_request_log. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://pypi.org/project/google-adk/2.2.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.34.3 和 2.2.0 两份 Python 发行文件，interactions_utils.build_interactions_request_log 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.34.3 with 2.2.0

Compare the signature of `google.adk.models.interactions_utils.build_interactions_request_log` in 1.34.3 and 2.2.0. Start with the arguments your application passes by name.

- New named parameters · `input_steps`
- Names found only in the earlier definition · `input_turns`
- New names without a default · `input_steps`
- Names formerly required in the definition · `input_turns`

## Inspect both wheels

The comparison uses `google_adk-1.34.3-py3-none-any.whl` and `google_adk-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.34.3-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
python inspect_ai_wheel.py "google_adk-2.2.0-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
```

[PyPI · 1.34.3 · 2026-06-02](https://pypi.org/project/google-adk/1.34.3/#files) · [PyPI · 2.2.0 · 2026-06-04](https://pypi.org/project/google-adk/2.2.0/#files)

## A regression check for your project

Find a call to `build_interactions_request_log` in your tests that worked with 1.34.3. Bind its arguments against the 2.2.0 signature. Record where `input_steps` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `input_steps` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `input_steps`? What should happen if it reaches `build_interactions_request_log` without that value?
