---
title: "openai 2.52.0 · ContentProvenanceChecks.with_streaming_response appears in the wheel"
description: "A comparison of openai 2.51.0 and 2.52.0 locates a change at ContentProvenanceChecks.with_streaming_response. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/openai/2.52.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 openai 2.51.0 与 2.52.0 的 Python 源文件，本次记录定位到 ContentProvenanceChecks.with_streaming_response。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.51.0 with 2.52.0

The inspected source contains a definition for `openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response` in 2.52.0. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## Inspect both wheels

The comparison uses `openai-2.51.0-py3-none-any.whl` and `openai-2.52.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai-2.51.0-py3-none-any.whl" "openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response"
python inspect_ai_wheel.py "openai-2.52.0-py3-none-any.whl" "openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response"
```

[PyPI · 2.51.0 · 2026-07-30](https://pypi.org/project/openai/2.51.0/#files) · [PyPI · 2.52.0 · 2026-07-31](https://pypi.org/project/openai/2.52.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `with_streaming_response`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `with_streaming_response` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.51.0 and 2.52.0, where should it check whether `with_streaming_response` is available?
