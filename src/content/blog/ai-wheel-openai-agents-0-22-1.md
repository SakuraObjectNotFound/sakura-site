---
title: "openai-agents 0.22.1 · pty_output.collect_pty_output adds the named parameter poll_output"
description: "Comparing the 0.22.0 and 0.22.1 Python distributions reveals a change to pty_output.collect_pty_output. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-08", "source": "https://pypi.org/project/openai-agents/0.22.1/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.22.0 和 0.22.1 两份 Python 发行文件，pty_output.collect_pty_output 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.22.0 with 0.22.1

Compare the signature of `agents.sandbox.session.pty_output.collect_pty_output` in 0.22.0 and 0.22.1. Start with the arguments your application passes by name.

- New named parameters · `poll_output`, `settle_output`, `wait_for_output`

## Inspect both wheels

The comparison uses `openai_agents-0.22.0-py3-none-any.whl` and `openai_agents-0.22.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.22.0-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
python inspect_ai_wheel.py "openai_agents-0.22.1-py3-none-any.whl" "agents.sandbox.session.pty_output.collect_pty_output"
```

[PyPI · 0.22.0 · 2026-08-19](https://pypi.org/project/openai-agents/0.22.0/#files) · [PyPI · 0.22.1 · 2026-09-08](https://pypi.org/project/openai-agents/0.22.1/#files)

## A regression check for your project

Take a working 0.22.0 call to `collect_pty_output` and repeat it on 0.22.1 with the same arguments. Then pass `poll_output` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.22.1.

[This month in AI](/ai/month/2026-09/)

## Reflections

`agents.sandbox.session.pty_output.collect_pty_output` gained `poll_output` with a default in 0.22.1. I would first replay the call used in 0.22.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agents.sandbox.session.pty_output.collect_pty_output`? What test would tell you whether it still controls `poll_output` after the move from 0.22.0 to 0.22.1?
