---
title: "pydantic-evals 2.52.0 · EvaluationReport.console_table 增加显式参数 ascii_only"
description: "对照 pydantic-evals 的 1.107.7 和 2.52.0 两份 Python 发行文件，EvaluationReport.console_table 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-evals/2.52.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.107.7 到 2.52.0 的变化

从 1.107.7 升到 2.52.0 时，先看 `pydantic_evals.reporting.EvaluationReport.console_table` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `ascii_only`

## 对照发行文件

对照对象是 `pydantic_evals-1.107.7-py3-none-any.whl` 与 `pydantic_evals-2.52.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pydantic_evals-1.107.7-py3-none-any.whl" "pydantic_evals.reporting.EvaluationReport.console_table"
python inspect_ai_wheel.py "pydantic_evals-2.52.0-py3-none-any.whl" "pydantic_evals.reporting.EvaluationReport.console_table"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-evals/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-evals/2.52.0/#files)

## 在项目里做一次回归测试

保留一条在 1.107.7 下通过的 `console_table` 调用，原样放到 2.52.0 里跑一遍。再按新签名给 `ascii_only` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`pydantic_evals.reporting.EvaluationReport.console_table` 在 2.52.0 新增了 `ascii_only`，并给它留了默认值。我的第一条测试会沿用 1.107.7 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.52.0 调用 `console_table` 时，省略 `ascii_only` 会取什么值？你准备拿哪一项结果和 1.107.7 对照？
