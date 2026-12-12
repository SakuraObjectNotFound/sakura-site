---
title: "smolagents 1.24.0 · local_python_executor.evaluate_python_code 增加显式参数 timeout_seconds"
description: "对照 smolagents 的 1.23.0 和 1.24.0 两份 Python 发行文件，local_python_executor.evaluate_python_code 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-16", "source": "https://pypi.org/project/smolagents/1.24.0/#files", "publisher": "smolagents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.23.0 到 1.24.0 的变化

从 1.23.0 升到 1.24.0 时，先看 `smolagents.local_python_executor.evaluate_python_code` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `timeout_seconds`

## 对照发行文件

对照对象是 `smolagents-1.23.0-py3-none-any.whl` 与 `smolagents-1.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "smolagents-1.23.0-py3-none-any.whl" "smolagents.local_python_executor.evaluate_python_code"
python inspect_ai_wheel.py "smolagents-1.24.0-py3-none-any.whl" "smolagents.local_python_executor.evaluate_python_code"
```

[PyPI · 1.23.0 · 2025-11-17](https://pypi.org/project/smolagents/1.23.0/#files) · [PyPI · 1.24.0 · 2026-01-16](https://pypi.org/project/smolagents/1.24.0/#files)

## 在项目里做一次回归测试

保留一条在 1.23.0 下通过的 `evaluate_python_code` 调用，原样放到 1.24.0 里跑一遍。再按新签名给 `timeout_seconds` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`smolagents.local_python_executor.evaluate_python_code` 在 1.24.0 新增了 `timeout_seconds`，并给它留了默认值。我的第一条测试会沿用 1.23.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.24.0 调用 `evaluate_python_code` 时，省略 `timeout_seconds` 会取什么值？你准备拿哪一项结果和 1.23.0 对照？
