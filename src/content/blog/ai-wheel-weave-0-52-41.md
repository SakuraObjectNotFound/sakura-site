---
title: "weave 0.52.41 · session.log_turn adds the named parameter started_at"
description: "Comparing the 0.52.38 and 0.52.41 Python distributions reveals a change to session.log_turn. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/weave/0.52.41/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.38 和 0.52.41 两份 Python 发行文件，session.log_turn 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.52.38 with 0.52.41

Compare the signature of `weave.session.session.log_turn` in 0.52.38 and 0.52.41. Start with the arguments your application passes by name.

- New named parameters · `started_at`, `ended_at`, `include_content`, `continue_parent_trace`

## Inspect both wheels

The comparison uses `weave-0.52.38-py3-none-any.whl` and `weave-0.52.41-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.52.38-py3-none-any.whl" "weave.session.session.log_turn"
python inspect_ai_wheel.py "weave-0.52.41-py3-none-any.whl" "weave.session.session.log_turn"
```

[PyPI · 0.52.38 · 2026-04-29](https://pypi.org/project/weave/0.52.38/#files) · [PyPI · 0.52.41 · 2026-05-19](https://pypi.org/project/weave/0.52.41/#files)

## A regression check for your project

Take a working 0.52.38 call to `log_turn` and repeat it on 0.52.41 with the same arguments. Then pass `started_at` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.52.41.

[This month in AI](/ai/month/2026-05/)

## Reflections

`weave.session.session.log_turn` gained `started_at` with a default in 0.52.41. I would first replay the call used in 0.52.38, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `weave.session.session.log_turn`? What test would tell you whether it still controls `started_at` after the move from 0.52.38 to 0.52.41?
