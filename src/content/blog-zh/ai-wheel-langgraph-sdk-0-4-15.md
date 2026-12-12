---
title: "langgraph-sdk 0.4.15 · 安装所需的 Python 版本"
description: "对照 langgraph-sdk 0.4.14 与 0.4.15 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langgraph-sdk/0.4.15/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.14 到 0.4.15 的变化

先在部署镜像里运行 `python --version`，把结果和下表两行 `Requires-Python` 逐一比对。开发机上的解释器如果更新，安装时就可能漏掉这处差异。

| 发行版本 | Requires-Python 的声明 |
|---|---|
| 0.4.14 | `>=3.10` |
| 0.4.15 | `>=3.11` |

## 对照发行文件

对照对象是 `langgraph_sdk-0.4.14-py3-none-any.whl` 与 `langgraph_sdk-0.4.15-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.4.14-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph_sdk-0.4.15-py3-none-any.whl"
```

[PyPI · 0.4.14 · 2026-11-06](https://pypi.org/project/langgraph-sdk/0.4.14/#files) · [PyPI · 0.4.15 · 2026-12-10](https://pypi.org/project/langgraph-sdk/0.4.15/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会把项目锁文件里的 Requires-Python 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

你还在维护的环境里，最旧的 Python 是哪个版本？它能安装表中的哪一版？
