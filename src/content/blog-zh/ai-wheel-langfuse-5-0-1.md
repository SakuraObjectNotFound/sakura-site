---
title: "langfuse 5.0.1 · BatchEvaluationRunner.run_async 增加显式参数 fields"
description: "对照 langfuse 的 4.18.0 和 5.0.1 两份 Python 发行文件，BatchEvaluationRunner.run_async 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/langfuse/5.0.1/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.18.0 到 5.0.1 的变化

从 4.18.0 升到 5.0.1 时，先看 `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `fields`
- 旧版单有的形参 · `scope`, `fetch_trace_fields`, `_additional_trace_tags`
- 旧版单有的无默认值项 · `scope`

## 对照发行文件

对照对象是 `langfuse-4.18.0-py3-none-any.whl` 与 `langfuse-5.0.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langfuse-4.18.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-5.0.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 4.18.0 · 2026-10-14](https://pypi.org/project/langfuse/4.18.0/#files) · [PyPI · 5.0.1 · 2026-10-14](https://pypi.org/project/langfuse/5.0.1/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `scope`，挑一个具体的值，沿着封装层追到 `run_async`。在 4.18.0 和 5.0.1 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

升级到 `langfuse 5.0.1` 时，我会先在配置字典里找 `scope`。`langfuse.batch_evaluation.BatchEvaluationRunner.run_async` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` 的参数？从 4.18.0 升到 5.0.1 后，怎样用一次测试查明 `scope` 是否仍由这一层决定？
