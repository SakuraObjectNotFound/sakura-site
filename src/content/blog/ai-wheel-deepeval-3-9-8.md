---
title: "deepeval 3.9.8 · utils.validate_evaluate_inputs drops the named parameter goldens"
description: "Comparing the 3.9.7 and 3.9.8 Python distributions reveals a change to utils.validate_evaluate_inputs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://pypi.org/project/deepeval/3.9.8/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 3.9.7 和 3.9.8 两份 Python 发行文件，utils.validate_evaluate_inputs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.9.7 with 3.9.8

Compare the signature of `deepeval.evaluate.utils.validate_evaluate_inputs` in 3.9.7 and 3.9.8. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `goldens`, `observed_callback`

## Inspect both wheels

The comparison uses `deepeval-3.9.7-py3-none-any.whl` and `deepeval-3.9.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "deepeval-3.9.7-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
python inspect_ai_wheel.py "deepeval-3.9.8-py3-none-any.whl" "deepeval.evaluate.utils.validate_evaluate_inputs"
```

[PyPI · 3.9.7 · 2026-04-14](https://pypi.org/project/deepeval/3.9.7/#files) · [PyPI · 3.9.8 · 2026-04-26](https://pypi.org/project/deepeval/3.9.8/#files)

## A regression check for your project

Search your call sites for `goldens`. Trace one value through the wrapper down to `validate_evaluate_inputs`. Test the call with the same input on 3.9.7 and 3.9.8, and check where each version consumes that value.

[This month in AI](/ai/month/2026-04/)

## Reflections

For `deepeval 3.9.8`, I would search configuration dictionaries for `goldens`. The signature of `deepeval.evaluate.utils.validate_evaluate_inputs` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `deepeval.evaluate.utils.validate_evaluate_inputs`? What test would tell you whether it still controls `goldens` after the move from 3.9.7 to 3.9.8?
