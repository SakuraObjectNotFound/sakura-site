---
title: "google-adk 2.2.0 · interactions_utils.build_interactions_request_log adds the named parameter input_steps"
description: "interactions_utils.build_interactions_request_log names input_steps explicitly in google-adk 2.2.0. The 1.34.3 signature leaves it off the list. The call site hasn’t moved. The signature pulled up another chair."
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://pypi.org/project/google-adk/2.2.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "interactions_utils.build_interactions_request_log 在 google-adk 2.2.0 明列了 input_steps，1.34.3 的签名没列这一项。调用处还没动，形参表已经加了把椅子。"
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

```shell
python inspect_ai_wheel.py "google_adk-1.34.3-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
python inspect_ai_wheel.py "google_adk-2.2.0-py3-none-any.whl" "google.adk.models.interactions_utils.build_interactions_request_log"
```

[PyPI · 1.34.3 · 2026-06-02](https://pypi.org/project/google-adk/1.34.3/#files) · [PyPI · 2.2.0 · 2026-06-04](https://pypi.org/project/google-adk/2.2.0/#files)

## A regression check for your project

Find a call to `build_interactions_request_log` in your tests that worked with 1.34.3. Bind its arguments against the 2.2.0 signature. Record where `input_steps` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-06/)

## Reflections

`google.adk.models.interactions_utils.build_interactions_request_log` requires `input_steps` in 2.2.0. The name `input_turns` from 1.34.3 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `google.adk.models.interactions_utils.build_interactions_request_log`? What test would tell you whether it still controls `input_steps` after the move from 1.34.3 to 2.2.0?
