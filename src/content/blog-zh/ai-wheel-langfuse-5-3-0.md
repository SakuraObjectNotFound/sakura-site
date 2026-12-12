---
title: "langfuse 5.3.0 · EvaluatorType.visit 增加显式参数 decision_model"
description: "对照 langfuse 的 5.2.0 和 5.3.0 两份 Python 发行文件，EvaluatorType.visit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://pypi.org/project/langfuse/5.3.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.2.0 到 5.3.0 的变化

从 5.2.0 升到 5.3.0 时，先看 `langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `decision_model`
- 新增无默认值项 · `decision_model`

## 对照发行文件

对照对象是 `langfuse-5.2.0-py3-none-any.whl` 与 `langfuse-5.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langfuse-5.2.0-py3-none-any.whl" "langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit"
python inspect_ai_wheel.py "langfuse-5.3.0-py3-none-any.whl" "langfuse.api.evaluation_commons.types.evaluator_type.EvaluatorType.visit"
```

[PyPI · 5.2.0 · 2026-11-05](https://pypi.org/project/langfuse/5.2.0/#files) · [PyPI · 5.3.0 · 2026-12-02](https://pypi.org/project/langfuse/5.3.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 5.2.0 上跑通过的 `visit` 调用。把原参数按 5.3.0 的签名绑定一次，查清 `decision_model` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `decision_model` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `decision_model`？如果拿不到这个值，调用 `visit` 的流程应该在哪一步停下来？
