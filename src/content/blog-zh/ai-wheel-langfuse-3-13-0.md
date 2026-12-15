---
title: "langfuse 3.13.0 · BatchEvaluationRunner.run_async 增加显式参数 fetch_trace_fields"
description: "签名变长了一点，调用时要不要多写一项？从 langfuse 3.12.1 升到 3.13.0，fetch_trace_fields 出现在 BatchEvaluationRunner.run_async 的显式形参里。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/langfuse/3.13.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.12.1 到 3.13.0 的变化

从 3.12.1 升到 3.13.0 时，先看 `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `fetch_trace_fields`

## 对照发行文件

对照对象是 `langfuse-3.12.1-py3-none-any.whl` 与 `langfuse-3.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langfuse-3.12.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-3.13.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 3.12.1 · 2026-01-27](https://pypi.org/project/langfuse/3.12.1/#files) · [PyPI · 3.13.0 · 2026-02-06](https://pypi.org/project/langfuse/3.13.0/#files)

## 在项目里做一次回归测试

保留一条在 3.12.1 下通过的 `run_async` 调用，原样放到 3.13.0 里跑一遍。再按新签名给 `fetch_trace_fields` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`langfuse.batch_evaluation.BatchEvaluationRunner.run_async` 在 3.13.0 新增了 `fetch_trace_fields`，并给它留了默认值。我的第一条测试会沿用 3.12.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.13.0 调用 `run_async` 时，省略 `fetch_trace_fields` 会取什么值？你准备拿哪一项结果和 3.12.1 对照？
