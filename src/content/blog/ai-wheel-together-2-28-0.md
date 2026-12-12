---
title: "together 2.28.0 · RealtimeResource.transcription appears in the wheel"
description: "A comparison of together 2.27.1 and 2.28.0 locates a change at RealtimeResource.transcription. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/together/2.28.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 together 2.27.1 与 2.28.0 的 Python 源文件，本次记录定位到 RealtimeResource.transcription。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.27.1 with 2.28.0

The inspected source contains a definition for `together.resources.realtime.RealtimeResource.transcription` in 2.28.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `input_audio_format`, `sample_rate`, `language`, `prompt`, `rolling_prompt`, `energy_gate_rms`, `session_params`, `turn_detection`, `reconnect`, `buffer`, `keepalive_silence`, `reprime_prompt`, `max_chunk_ms`, `event_callback`, `extra_query`, `extra_headers`

Parameters with no declared default include `model`.

## Inspect both wheels

The comparison uses `together-2.27.1-py3-none-any.whl` and `together-2.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.27.1-py3-none-any.whl" "together.resources.realtime.RealtimeResource.transcription"
python inspect_ai_wheel.py "together-2.28.0-py3-none-any.whl" "together.resources.realtime.RealtimeResource.transcription"
```

[PyPI · 2.27.1 · 2026-07-23](https://pypi.org/project/together/2.27.1/#files) · [PyPI · 2.28.0 · 2026-07-24](https://pypi.org/project/together/2.28.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `transcription`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would look up references to `transcription` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.27.1 and 2.28.0, where should it check whether `transcription` is available?
