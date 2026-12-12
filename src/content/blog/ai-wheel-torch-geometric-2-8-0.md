---
title: "torch-geometric 2.8.0 · PyGModelHubMixin.from_pretrained drops the named parameter resume_download"
description: "Comparing the 2.7.0 and 2.8.0 Python distributions reveals a change to PyGModelHubMixin.from_pretrained. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-05", "source": "https://pypi.org/project/torch-geometric/2.8.0/#files", "publisher": "torch-geometric · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torch-geometric 的 2.7.0 和 2.8.0 两份 Python 发行文件，PyGModelHubMixin.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.7.0 with 2.8.0

Compare the signature of `torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained` in 2.7.0 and 2.8.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `resume_download`, `proxies`

## Inspect both wheels

The comparison uses `torch_geometric-2.7.0-py3-none-any.whl` and `torch_geometric-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torch_geometric-2.7.0-py3-none-any.whl" "torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained"
python inspect_ai_wheel.py "torch_geometric-2.8.0-py3-none-any.whl" "torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained"
```

[PyPI · 2.7.0 · 2025-10-15](https://pypi.org/project/torch-geometric/2.7.0/#files) · [PyPI · 2.8.0 · 2026-06-05](https://pypi.org/project/torch-geometric/2.8.0/#files)

## A regression check for your project

Search your call sites for `resume_download`. Trace one value through the wrapper down to `from_pretrained`. Test the call with the same input on 2.7.0 and 2.8.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-06/)

## Reflections

For `torch-geometric 2.8.0`, I would search configuration dictionaries for `resume_download`. The signature of `torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `torch_geometric.nn.model_hub.PyGModelHubMixin.from_pretrained`? What test would tell you whether it still controls `resume_download` after the move from 2.7.0 to 2.8.0?
