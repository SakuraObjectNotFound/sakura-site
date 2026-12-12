---
title: "anthropic 2.14.0 · AsyncUserProfilesWithStreamingResponse.providers appears in the wheel"
description: "A comparison of anthropic 2.13.0 and 2.14.0 locates a change at AsyncUserProfilesWithStreamingResponse.providers. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/anthropic/2.14.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 anthropic 2.13.0 与 2.14.0 的 Python 源文件，本次记录定位到 AsyncUserProfilesWithStreamingResponse.providers。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.13.0 with 2.14.0

The inspected source contains a definition for `anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers` in 2.14.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `anthropic-2.13.0-py3-none-any.whl` and `anthropic-2.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-2.13.0-py3-none-any.whl" "anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers"
python inspect_ai_wheel.py "anthropic-2.14.0-py3-none-any.whl" "anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers"
```

[PyPI · 2.13.0 · 2026-11-23](https://pypi.org/project/anthropic/2.13.0/#files) · [PyPI · 2.14.0 · 2026-11-24](https://pypi.org/project/anthropic/2.14.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `providers`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would look up references to `providers` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.13.0 and 2.14.0, where should it check whether `providers` is available?
