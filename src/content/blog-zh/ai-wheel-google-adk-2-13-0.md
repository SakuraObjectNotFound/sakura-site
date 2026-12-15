---
title: "google-adk 2.13.0 · EvaluationGenerator.convert_events_to_eval_invocations 增加显式参数 model_durations_per_invocation"
description: "签名变长了一点，调用时要不要多写一项？google-adk 2.12.0 → 2.13.0，EvaluationGenerator.convert_events_to_eval_invocations 新增显式参数 model_durations_per_invocation。"
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/google-adk/2.13.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.12.0 到 2.13.0 的变化

从 2.12.0 升到 2.13.0 时，先看 `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model_durations_per_invocation`, `tool_durations_per_invocation`

## 对照发行文件

对照对象是 `google_adk-2.12.0-py3-none-any.whl` 与 `google_adk-2.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-2.12.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
python inspect_ai_wheel.py "google_adk-2.13.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
```

[PyPI · 2.12.0 · 2026-10-13](https://pypi.org/project/google-adk/2.12.0/#files) · [PyPI · 2.13.0 · 2026-10-23](https://pypi.org/project/google-adk/2.13.0/#files)

## 在项目里做一次回归测试

保留一条在 2.12.0 下通过的 `convert_events_to_eval_invocations` 调用，原样放到 2.13.0 里跑一遍。再按新签名给 `model_durations_per_invocation` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` 在 2.13.0 新增了 `model_durations_per_invocation`，并给它留了默认值。我的第一条测试会沿用 2.12.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` 的参数？从 2.12.0 升到 2.13.0 后，怎样用一次测试查明 `model_durations_per_invocation` 是否仍由这一层决定？
