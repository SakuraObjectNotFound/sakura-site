---
title: "langchain-google-genai 4.6.0 · ChatGoogleGenerativeAI.astream 的新定义"
description: "逐项比对 langchain-google-genai 4.5.4 与 4.6.0 的 Python 源文件，本次记录定位到 ChatGoogleGenerativeAI.astream。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/langchain-google-genai/4.6.0/#files", "publisher": "langchain-google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.5.4 到 4.6.0 的变化

在扫描到的源码中，`langchain_google_genai.chat_models.ChatGoogleGenerativeAI.astream` 的定义出现于 4.6.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`input`, `config`, `stop`

其中没有默认值的形参为 `input`。

## 对照发行文件

对照对象是 `langchain_google_genai-4.5.4-py3-none-any.whl` 与 `langchain_google_genai-4.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_google_genai-4.5.4-py3-none-any.whl" "langchain_google_genai.chat_models.ChatGoogleGenerativeAI.astream"
python inspect_ai_wheel.py "langchain_google_genai-4.6.0-py3-none-any.whl" "langchain_google_genai.chat_models.ChatGoogleGenerativeAI.astream"
```

[PyPI · 4.5.4 · 2026-12-01](https://pypi.org/project/langchain-google-genai/4.5.4/#files) · [PyPI · 4.6.0 · 2026-12-08](https://pypi.org/project/langchain-google-genai/4.6.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `astream`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

在 4.6.0 的源码里，`langchain_google_genai.chat_models.ChatGoogleGenerativeAI.astream` 是异步定义。4.5.4 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.5.4 和 4.6.0，你会在哪一步检查 `astream` 是否可用？
