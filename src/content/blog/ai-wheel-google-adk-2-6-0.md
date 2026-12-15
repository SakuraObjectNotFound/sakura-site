---
title: "google-adk 2.6.0 · interactions_utils.convert_interaction_event_to_llm_response adds the named parameter state"
description: "interactions_utils.convert_interaction_event_to_llm_response names state explicitly in google-adk 2.6.0. The 1.36.2 signature leaves it off the list. Pairing old code with new docs? Circle this name."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/google-adk/2.6.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "interactions_utils.convert_interaction_event_to_llm_response 在 google-adk 2.6.0 明列了 state，1.36.2 的签名没列这一项。老版本和新文档同桌时，这个名字值得圈出来。"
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

```shell
python inspect_ai_wheel.py "google_adk-1.36.2-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
python inspect_ai_wheel.py "google_adk-2.6.0-py3-none-any.whl" "google.adk.models.interactions_utils.convert_interaction_event_to_llm_response"
```

[PyPI · 1.36.2 · 2026-07-21](https://pypi.org/project/google-adk/1.36.2/#files) · [PyPI · 2.6.0 · 2026-07-30](https://pypi.org/project/google-adk/2.6.0/#files)

## A regression check for your project

Find a call to `convert_interaction_event_to_llm_response` in your tests that worked with 1.36.2. Bind its arguments against the 2.6.0 signature. Record where `state` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-07/)

## Reflections

`google.adk.models.interactions_utils.convert_interaction_event_to_llm_response` requires `state` in 2.6.0. The name `aggregated_parts` from 1.36.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `google.adk.models.interactions_utils.convert_interaction_event_to_llm_response`? What test would tell you whether it still controls `state` after the move from 1.36.2 to 2.6.0?
