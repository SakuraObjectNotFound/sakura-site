---
title: "openinference-instrumentation-langchain 0.1.81 · openinference-semantic-conventions 的依赖声明有变化"
description: "对照 openinference-instrumentation-langchain 0.1.80 与 0.1.81 的发行元数据，检查 openinference-semantic-conventions 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/openinference-instrumentation-langchain/0.1.81/#files", "publisher": "openinference-instrumentation-langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.1.80 到 0.1.81 的变化

先在部署用的锁文件里找到 `openinference-semantic-conventions`，记下实际锁定的版本，再对照 0.1.80 和 0.1.81 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | openinference-semantic-conventions 的声明 |
|---|---|
| 0.1.80 | `>=0.1.41` |
| 0.1.81 | `>=0.1.42` |

## 对照发行文件

对照对象是 `openinference_instrumentation_langchain-0.1.80-py3-none-any.whl` 与 `openinference_instrumentation_langchain-0.1.81-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.80-py3-none-any.whl"
python inspect_ai_wheel.py "openinference_instrumentation_langchain-0.1.81-py3-none-any.whl"
```

[PyPI · 0.1.80 · 2026-10-23](https://pypi.org/project/openinference-instrumentation-langchain/0.1.80/#files) · [PyPI · 0.1.81 · 2026-10-29](https://pypi.org/project/openinference-instrumentation-langchain/0.1.81/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会把项目锁文件里的 openinference-semantic-conventions 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `openinference-semantic-conventions` 的版本限制最严？升级后，解析器会选中哪个版本？
