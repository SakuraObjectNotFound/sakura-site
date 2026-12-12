---
title: "langsmith 0.15.1 · Client.evaluate 增加显式参数 upload_runs"
description: "对照 langsmith 的 0.15.0 和 0.15.1 两份 Python 发行文件，Client.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-20", "source": "https://pypi.org/project/langsmith/0.15.1/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `langsmith.client.Client.evaluate` 的定义位置，可以看到这些差异。

- 新增形参 · `upload_runs`
- 旧版单有的形参 · `upload_results`

## 如何复核

对照对象是 `langsmith-0.15.0-py3-none-any.whl` 与 `langsmith-0.15.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.15.0-py3-none-any.whl" "langsmith.client.Client.evaluate"
python inspect_ai_wheel.py "langsmith-0.15.1-py3-none-any.whl" "langsmith.client.Client.evaluate"
```

[PyPI · 0.15.0 · 2026-11-17](https://pypi.org/project/langsmith/0.15.0/#files) · [PyPI · 0.15.1 · 2026-11-20](https://pypi.org/project/langsmith/0.15.1/#files)

## 留给应用的一项回归练习

固定一个正常结果和一个已知偏差，逐项记下记录编号、分数及分母，避免只对比汇总值。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `upload_runs` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

若总分相同，两条记录的评分是否可能已经互换？
