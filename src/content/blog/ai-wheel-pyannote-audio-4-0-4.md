---
title: "pyannote-audio 4.0.4 · sample.load_stm appears in the wheel"
description: "A comparison of pyannote-audio 4.0.3 and 4.0.4 locates a change at sample.load_stm. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-07", "source": "https://pypi.org/project/pyannote-audio/4.0.4/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "逐项比对 pyannote-audio 4.0.3 与 4.0.4 的 Python 源文件，本次记录定位到 sample.load_stm。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 4.0.3 with 4.0.4

The inspected source contains a definition for `pyannote.audio.sample.load_stm` in 4.0.4. The corresponding path in the other wheel has no matching definition.

Named parameters: `file_stm`

Parameters with no declared default include `file_stm`.

## Inspect both wheels

The comparison uses `pyannote_audio-4.0.3-py3-none-any.whl` and `pyannote_audio-4.0.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.3-py3-none-any.whl" "pyannote.audio.sample.load_stm"
python inspect_ai_wheel.py "pyannote_audio-4.0.4-py3-none-any.whl" "pyannote.audio.sample.load_stm"
```

[PyPI · 4.0.3 · 2025-12-07](https://pypi.org/project/pyannote-audio/4.0.3/#files) · [PyPI · 4.0.4 · 2026-02-07](https://pypi.org/project/pyannote-audio/4.0.4/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load_stm`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `load_stm` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 4.0.3 and 4.0.4, where should it check whether `load_stm` is available?
