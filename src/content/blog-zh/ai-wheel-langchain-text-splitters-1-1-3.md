---
title: "langchain-text-splitters 1.1.3 · TokenTextSplitter.from_tiktoken_encoder 的新定义"
description: "逐项比对 langchain-text-splitters 1.1.2 与 1.1.3 的 Python 源文件，本次记录定位到 TokenTextSplitter.from_tiktoken_encoder。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/langchain-text-splitters/1.1.3/#files", "publisher": "langchain-text-splitters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.2 到 1.1.3 的变化

在扫描到的源码中，`langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder` 的定义出现于 1.1.3，另一份 wheel 中同一路径没有对应定义。

显式形参：`encoding_name`, `model_name`, `allowed_special`, `disallowed_special`

## 对照发行文件

对照对象是 `langchain_text_splitters-1.1.2-py3-none-any.whl` 与 `langchain_text_splitters-1.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_text_splitters-1.1.2-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
python inspect_ai_wheel.py "langchain_text_splitters-1.1.3-py3-none-any.whl" "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
```

[PyPI · 1.1.2 · 2026-04-16](https://pypi.org/project/langchain-text-splitters/1.1.2/#files) · [PyPI · 1.1.3 · 2026-10-02](https://pypi.org/project/langchain-text-splitters/1.1.3/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `from_tiktoken_encoder`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

在 1.1.3 的源码里，`langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder` 是同步定义。1.1.2 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.1.2 和 1.1.3，你会在哪一步检查 `from_tiktoken_encoder` 是否可用？
