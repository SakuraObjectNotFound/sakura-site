---
title: "google-adk 2.7.0 · AgentEvaluator.evaluate 增加显式参数 artifact_service"
description: "对照 google-adk 的 1.38.0 和 2.7.0 两份 Python 发行文件，AgentEvaluator.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/google-adk/2.7.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.38.0 到 2.7.0 的变化

从 1.38.0 升到 2.7.0 时，先看 `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `artifact_service`, `output_file`, `app_name`, `eval_set_results_manager`

## 对照发行文件

对照对象是 `google_adk-1.38.0-py3-none-any.whl` 与 `google_adk-2.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "google_adk-1.38.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
python inspect_ai_wheel.py "google_adk-2.7.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
```

[PyPI · 1.38.0 · 2026-08-07](https://pypi.org/project/google-adk/1.38.0/#files) · [PyPI · 2.7.0 · 2026-08-13](https://pypi.org/project/google-adk/2.7.0/#files)

## 在项目里做一次回归测试

保留一条在 1.38.0 下通过的 `evaluate` 调用，原样放到 2.7.0 里跑一遍。再按新签名给 `artifact_service` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` 在 2.7.0 新增了 `artifact_service`，并给它留了默认值。我的第一条测试会沿用 1.38.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` 的参数？从 1.38.0 升到 2.7.0 后，怎样用一次测试查明 `artifact_service` 是否仍由这一层决定？
