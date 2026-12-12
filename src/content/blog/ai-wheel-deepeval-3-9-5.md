---
title: "deepeval 3.9.5 · Prompt.create_polling_task adds the named parameter branch"
description: "Comparing the 3.9.4 and 3.9.5 Python distributions reveals a change to Prompt.create_polling_task. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/deepeval/3.9.5/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.9.4 和 3.9.5 两份 Python 发行文件，Prompt.create_polling_task 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.9.4 with 3.9.5

Compare the signature of `deepeval.prompt.prompt.Prompt.create_polling_task` in 3.9.4 and 3.9.5. Start with the arguments your application passes by name.

- New named parameters · `branch`
- New names without a default · `branch`

## Inspect both wheels

The comparison uses `deepeval-3.9.4-py3-none-any.whl` and `deepeval-3.9.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "deepeval-3.9.4-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
python inspect_ai_wheel.py "deepeval-3.9.5-py3-none-any.whl" "deepeval.prompt.prompt.Prompt.create_polling_task"
```

[PyPI · 3.9.4 · 2026-03-30](https://pypi.org/project/deepeval/3.9.4/#files) · [PyPI · 3.9.5 · 2026-03-31](https://pypi.org/project/deepeval/3.9.5/#files)

## A regression check for your project

Find a call to `create_polling_task` in your tests that worked with 3.9.4. Bind its arguments against the 3.9.5 signature. Record where `branch` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would keep one call to `deepeval.prompt.prompt.Prompt.create_polling_task` that omits `branch`. The 3.9.4 signature did not require it, but 3.9.5 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `branch`? What should happen if it reaches `create_polling_task` without that value?
