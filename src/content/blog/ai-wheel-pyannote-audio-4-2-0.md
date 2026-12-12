---
title: "pyannote-audio 4.2.0 · pyannote-metrics in the dependency manifest"
description: "Compare the pyannote-audio manifests for 4.1.1 and 4.2.0 to see how pyannote-metrics affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/pyannote-audio/4.2.0/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pyannote-audio 4.1.1 与 4.2.0 的发行元数据，检查 pyannote-metrics 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 4.1.1 with 4.2.0

Find `pyannote-metrics` in the lockfile for your deployed application. Compare the pinned version with the declarations for 4.1.1 and 4.2.0. A dependency can also arrive through another package.

| Release | Declaration for pyannote-metrics |
|---|---|
| 4.1.1 | `>=4.2.0` |
| 4.2.0 | `>=4.3.0` |

## Inspect both wheels

The comparison uses `pyannote_audio-4.1.1-py3-none-any.whl` and `pyannote_audio-4.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pyannote_audio-4.1.1-py3-none-any.whl"
python inspect_ai_wheel.py "pyannote_audio-4.2.0-py3-none-any.whl"
```

[PyPI · 4.1.1 · 2026-11-19](https://pypi.org/project/pyannote-audio/4.1.1/#files) · [PyPI · 4.2.0 · 2026-12-03](https://pypi.org/project/pyannote-audio/4.2.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

Try `pyannote-metrics 4.2.0` as a boundary case. It satisfies the specifier in `pyannote-audio 4.1.1` and falls outside the one in 4.2.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `pyannote-metrics` used with `pyannote-audio 4.2.0` meet both `>=4.2.0` and `>=4.3.0`? Which constraint could block a rollback?
