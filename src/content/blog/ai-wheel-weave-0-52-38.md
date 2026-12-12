---
title: "weave 0.52.38 · api.init adds the named parameter postprocess_inputs"
description: "Comparing the 0.52.37 and 0.52.38 Python distributions reveals a change to api.init. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/weave/0.52.38/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 weave 的 0.52.37 和 0.52.38 两份 Python 发行文件，api.init 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.52.37 with 0.52.38

Compare the signature of `weave.trace.api.init` in 0.52.37 and 0.52.38. Start with the arguments your application passes by name.

- New named parameters · `postprocess_inputs`, `postprocess_output`, `attributes`

## Inspect both wheels

The comparison uses `weave-0.52.37-py3-none-any.whl` and `weave-0.52.38-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weave-0.52.37-py3-none-any.whl" "weave.trace.api.init"
python inspect_ai_wheel.py "weave-0.52.38-py3-none-any.whl" "weave.trace.api.init"
```

[PyPI · 0.52.37 · 2026-04-17](https://pypi.org/project/weave/0.52.37/#files) · [PyPI · 0.52.38 · 2026-04-29](https://pypi.org/project/weave/0.52.38/#files)

## A regression check for your project

Take a working 0.52.37 call to `init` and repeat it on 0.52.38 with the same arguments. Then pass `postprocess_inputs` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.52.38.

[This month in AI](/ai/month/2026-04/)

## Reflections

`weave.trace.api.init` gained `postprocess_inputs` with a default in 0.52.38. I would first replay the call used in 0.52.37, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `weave.trace.api.init`? What test would tell you whether it still controls `postprocess_inputs` after the move from 0.52.37 to 0.52.38?
