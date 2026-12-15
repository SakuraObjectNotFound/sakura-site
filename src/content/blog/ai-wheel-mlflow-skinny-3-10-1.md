---
title: "mlflow-skinny 3.10.1 · autolog.autolog adds the named parameter disable_openai_agent_tracer"
description: "autolog.autolog names disable_openai_agent_tracer explicitly in mlflow-skinny 3.10.1. The 3.10.0 signature leaves it off the list. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/mlflow-skinny/3.10.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "autolog.autolog 在 mlflow-skinny 3.10.1 明列了 disable_openai_agent_tracer，3.10.0 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 3.10.0 with 3.10.1

Compare the signature of `mlflow.openai.autolog.autolog` in 3.10.0 and 3.10.1. Start with the arguments your application passes by name.

- New named parameters · `disable_openai_agent_tracer`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.10.0-py3-none-any.whl` and `mlflow_skinny-3.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.openai.autolog.autolog"
python inspect_ai_wheel.py "mlflow_skinny-3.10.1-py3-none-any.whl" "mlflow.openai.autolog.autolog"
```

[PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files) · [PyPI · 3.10.1 · 2026-03-05](https://pypi.org/project/mlflow-skinny/3.10.1/#files)

## A regression check for your project

Take a working 3.10.0 call to `autolog` and repeat it on 3.10.1 with the same arguments. Then pass `disable_openai_agent_tracer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.10.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

`mlflow.openai.autolog.autolog` gained `disable_openai_agent_tracer` with a default in 3.10.1. I would first replay the call used in 3.10.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `autolog` use when you omit `disable_openai_agent_tracer` in 3.10.1? Which observable result would you compare with 3.10.0?
