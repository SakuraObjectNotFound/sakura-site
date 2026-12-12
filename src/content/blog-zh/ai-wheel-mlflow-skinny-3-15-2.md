---
title: "mlflow-skinny 3.15.2 · datasets.get_dataset 增加显式参数 version"
description: "对照 mlflow-skinny 的 3.15.1 和 3.15.2 两份 Python 发行文件，datasets.get_dataset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/mlflow-skinny/3.15.2/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.15.1 到 3.15.2 的变化

从 3.15.1 升到 3.15.2 时，先看 `mlflow.genai.datasets.get_dataset` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `version`

## 对照发行文件

对照对象是 `mlflow_skinny-3.15.1-py3-none-any.whl` 与 `mlflow_skinny-3.15.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.15.1-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
python inspect_ai_wheel.py "mlflow_skinny-3.15.2-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
```

[PyPI · 3.15.1 · 2026-08-03](https://pypi.org/project/mlflow-skinny/3.15.1/#files) · [PyPI · 3.15.2 · 2026-08-26](https://pypi.org/project/mlflow-skinny/3.15.2/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`mlflow.genai.datasets.get_dataset` 在 3.15.2 新增了 `version`，并给它留了默认值。我的第一条测试会沿用 3.15.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.15.2 调用 `get_dataset` 时，省略 `version` 会取什么值？你准备拿哪一项结果和 3.15.1 对照？
