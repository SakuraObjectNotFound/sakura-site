---
title: "google-adk 2.15.0 · interactions_utils.generate_content_via_interactions adds the named parameter exclude_runtime_tag"
description: "Compare interactions_utils.generate_content_via_interactions in google-adk 2.14.1 and 2.15.0. The newer signature names exclude_runtime_tag explicitly. A quick code review puzzle. Which entry just got a name tag?"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/google-adk/2.15.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 google-adk 2.14.1 升到 2.15.0，exclude_runtime_tag 出现在 interactions_utils.generate_content_via_interactions 的显式形参里。代码评审里的一道眼力题，哪一项刚有了名牌？"
updatedDate: 2026-12-12
---

## Comparing 2.14.1 with 2.15.0

Compare the signature of `google.adk.models.interactions_utils.generate_content_via_interactions` in 2.14.1 and 2.15.0. Start with the arguments your application passes by name.

- New named parameters · `exclude_runtime_tag`

## Inspect both wheels

The comparison uses `google_adk-2.14.1-py3-none-any.whl` and `google_adk-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-2.14.1-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
python inspect_ai_wheel.py "google_adk-2.15.0-py3-none-any.whl" "google.adk.models.interactions_utils.generate_content_via_interactions"
```

[PyPI · 2.14.1 · 2026-11-12](https://pypi.org/project/google-adk/2.14.1/#files) · [PyPI · 2.15.0 · 2026-11-20](https://pypi.org/project/google-adk/2.15.0/#files)

## A regression check for your project

Take a working 2.14.1 call to `generate_content_via_interactions` and repeat it on 2.15.0 with the same arguments. Then pass `exclude_runtime_tag` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.15.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`google.adk.models.interactions_utils.generate_content_via_interactions` gained `exclude_runtime_tag` with a default in 2.15.0. I would first replay the call used in 2.14.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `generate_content_via_interactions` use when you omit `exclude_runtime_tag` in 2.15.0? Which observable result would you compare with 2.14.1?
