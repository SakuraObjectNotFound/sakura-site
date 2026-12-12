---
title: "langchain-core 1.4.8 · BaseTool.model_copy 的新定义"
description: "逐项比对 langchain-core 1.4.7 与 1.4.8 的 Python 源文件，本次记录定位到 BaseTool.model_copy。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/langchain-core/1.4.8/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.4.7 到 1.4.8 的变化

在扫描到的源码中，`langchain_core.tools.base.BaseTool.model_copy` 的定义出现于 1.4.8，另一份 wheel 中同一路径没有对应定义。

显式形参：`update`, `deep`

## 对照发行文件

对照对象是 `langchain_core-1.4.7-py3-none-any.whl` 与 `langchain_core-1.4.8-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_core-1.4.7-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
python inspect_ai_wheel.py "langchain_core-1.4.8-py3-none-any.whl" "langchain_core.tools.base.BaseTool.model_copy"
```

[PyPI · 1.4.7 · 2026-06-12](https://pypi.org/project/langchain-core/1.4.7/#files) · [PyPI · 1.4.8 · 2026-06-18](https://pypi.org/project/langchain-core/1.4.8/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `model_copy`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `model_copy`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 1.4.7 和 1.4.8，你会在哪一步检查 `model_copy` 是否可用？
