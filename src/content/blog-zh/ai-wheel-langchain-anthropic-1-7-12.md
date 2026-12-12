---
title: "langchain-anthropic 1.7.12 · langchain-core 的依赖声明有变化"
description: "对照 langchain-anthropic 1.7.11 与 1.7.12 的发行元数据，检查 langchain-core 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/langchain-anthropic/1.7.12/#files", "publisher": "langchain-anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.11 到 1.7.12 的变化

先在部署用的锁文件里找到 `langchain-core`，记下实际锁定的版本，再对照 1.7.11 和 1.7.12 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | langchain-core 的声明 |
|---|---|
| 1.7.11 | `<2.0.0,>=1.8.2` |
| 1.7.12 | `<2.0.0,>=1.8.4` |

## 对照发行文件

对照对象是 `langchain_anthropic-1.7.11-py3-none-any.whl` 与 `langchain_anthropic-1.7.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langchain_anthropic-1.7.11-py3-none-any.whl"
python inspect_ai_wheel.py "langchain_anthropic-1.7.12-py3-none-any.whl"
```

[PyPI · 1.7.11 · 2026-11-18](https://pypi.org/project/langchain-anthropic/1.7.11/#files) · [PyPI · 1.7.12 · 2026-11-19](https://pypi.org/project/langchain-anthropic/1.7.12/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会把项目锁文件里的 langchain-core 与这两条声明并排放置。元数据约束描述解析器可以选择的范围；实际装进环境的版本还要看其他依赖和锁文件。

## 思考

在你的项目里，哪个包对 `langchain-core` 的版本限制最严？升级后，解析器会选中哪个版本？
