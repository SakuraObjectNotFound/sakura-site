---
title: "dashscope 1.25.10 · SessionManager.reset 的新定义"
description: "逐项比对 dashscope 1.25.9 与 1.25.10 的 Python 源文件，本次记录定位到 SessionManager.reset。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/dashscope/1.25.10/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.25.9 到 1.25.10 的变化

在扫描到的源码中，`dashscope.common.session_manager.SessionManager.reset` 的定义出现于 1.25.10，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `dashscope-1.25.9-py3-none-any.whl` 与 `dashscope-1.25.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dashscope-1.25.9-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
python inspect_ai_wheel.py "dashscope-1.25.10-py3-none-any.whl" "dashscope.common.session_manager.SessionManager.reset"
```

[PyPI · 1.25.9 · 2026-01-21](https://pypi.org/project/dashscope/1.25.9/#files) · [PyPI · 1.25.10 · 2026-01-29](https://pypi.org/project/dashscope/1.25.10/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `reset`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 1.25.10 的源码里，`dashscope.common.session_manager.SessionManager.reset` 是同步定义。1.25.9 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.25.9 和 1.25.10，你会在哪一步检查 `reset` 是否可用？
