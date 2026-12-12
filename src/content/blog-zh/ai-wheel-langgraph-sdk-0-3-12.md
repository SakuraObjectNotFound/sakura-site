---
title: "langgraph-sdk 0.3.12 · cache.swr 的新定义"
description: "逐项比对 langgraph-sdk 0.3.11 与 0.3.12 的 Python 源文件，本次记录定位到 cache.swr。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/langgraph-sdk/0.3.12/#files", "publisher": "langgraph-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.11 到 0.3.12 的变化

在扫描到的源码中，`langgraph_sdk.cache.swr` 的定义出现于 0.3.12，另一份 wheel 中同一路径没有对应定义。

显式形参：`key`, `loader`, `fresh_for`, `max_age`, `model`

其中没有默认值的形参为 `key`, `loader`。

## 对照发行文件

对照对象是 `langgraph_sdk-0.3.11-py3-none-any.whl` 与 `langgraph_sdk-0.3.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langgraph_sdk-0.3.11-py3-none-any.whl" "langgraph_sdk.cache.swr"
python inspect_ai_wheel.py "langgraph_sdk-0.3.12-py3-none-any.whl" "langgraph_sdk.cache.swr"
```

[PyPI · 0.3.11 · 2026-03-11](https://pypi.org/project/langgraph-sdk/0.3.11/#files) · [PyPI · 0.3.12 · 2026-03-18](https://pypi.org/project/langgraph-sdk/0.3.12/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `swr`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会先查应用里谁引用了 `swr`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 0.3.11 和 0.3.12，你会在哪一步检查 `swr` 是否可用？
