---
title: "openai-agents 0.17.6 · tool.function_tool adds the named parameter custom_data_extractor"
description: "Take a before-and-after photo of the parameter list. This name stands out. openai-agents 0.17.6 adds custom_data_extractor to the named parameters of tool.function_tool compared with 0.17.5."
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/openai-agents/0.17.6/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。openai-agents 0.17.5 → 0.17.6，tool.function_tool 新增显式参数 custom_data_extractor。"
updatedDate: 2026-12-12
---

## Comparing 0.17.5 with 0.17.6

Compare the signature of `agents.tool.function_tool` in 0.17.5 and 0.17.6. Start with the arguments your application passes by name.

- New named parameters · `custom_data_extractor`

## Inspect both wheels

The comparison uses `openai_agents-0.17.5-py3-none-any.whl` and `openai_agents-0.17.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.17.5-py3-none-any.whl" "agents.tool.function_tool"
python inspect_ai_wheel.py "openai_agents-0.17.6-py3-none-any.whl" "agents.tool.function_tool"
```

[PyPI · 0.17.5 · 2026-06-11](https://pypi.org/project/openai-agents/0.17.5/#files) · [PyPI · 0.17.6 · 2026-06-19](https://pypi.org/project/openai-agents/0.17.6/#files)

## A regression check for your project

Take a working 0.17.5 call to `function_tool` and repeat it on 0.17.6 with the same arguments. Then pass `custom_data_extractor` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.17.6.

[This month in AI](/ai/month/2026-06/)

## Reflections

`agents.tool.function_tool` gained `custom_data_extractor` with a default in 0.17.6. I would first replay the call used in 0.17.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `function_tool` use when you omit `custom_data_extractor` in 0.17.6? Which observable result would you compare with 0.17.5?
