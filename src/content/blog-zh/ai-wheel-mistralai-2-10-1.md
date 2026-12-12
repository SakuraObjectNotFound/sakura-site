---
title: "mistralai 2.10.1 · Evaluations.create_pipeline_config 增加显式参数 definitions"
description: "对照 mistralai 的 2.10.0 和 2.10.1 两份 Python 发行文件，Evaluations.create_pipeline_config 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-15", "source": "https://pypi.org/project/mistralai/2.10.1/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在 `mistralai.client.evaluations.Evaluations.create_pipeline_config` 的定义位置，可以看到这些差异。

- 新增形参 · `definitions`
- 旧版单有的形参 · `definition`, `slug`, `group`
- 新增无默认值项 · `definitions`
- 旧版单有的无默认值项 · `definition`

## 如何复核

对照对象是 `mistralai-2.10.0-py3-none-any.whl` 与 `mistralai-2.10.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "mistralai-2.10.0-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
python inspect_ai_wheel.py "mistralai-2.10.1-py3-none-any.whl" "mistralai.client.evaluations.Evaluations.create_pipeline_config"
```

[PyPI · 2.10.0 · 2026-09-09](https://pypi.org/project/mistralai/2.10.0/#files) · [PyPI · 2.10.1 · 2026-09-15](https://pypi.org/project/mistralai/2.10.1/#files)

## 留给应用的一项回归练习

固定一个正常结果和一个已知偏差，逐项记下记录编号、分数及分母，避免只对比汇总值。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `definitions` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若总分相同，两条记录的评分是否可能已经互换？
