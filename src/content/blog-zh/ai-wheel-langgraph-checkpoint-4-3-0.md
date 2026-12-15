---
title: "langgraph-checkpoint 4.3.0 · base.writes_sort_key 的新定义"
description: "langgraph-checkpoint 4.2.0 → 4.3.0，新版源码里找到了 base.writes_sort_key，旧包同一路径没有对应定义。名字找到了，接着看看签名里写了谁。"
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/langgraph-checkpoint/4.3.0/#files", "publisher": "langgraph-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.2.0 到 4.3.0 的变化

在扫描到的源码中，`langgraph.checkpoint.base.writes_sort_key` 的定义出现于 4.3.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`task_path`, `task_id`, `idx`

其中没有默认值的形参为 `task_path`。

## 对照发行文件

对照对象是 `langgraph_checkpoint-4.2.0-py3-none-any.whl` 与 `langgraph_checkpoint-4.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langgraph_checkpoint-4.2.0-py3-none-any.whl" "langgraph.checkpoint.base.writes_sort_key"
python inspect_ai_wheel.py "langgraph_checkpoint-4.3.0-py3-none-any.whl" "langgraph.checkpoint.base.writes_sort_key"
```

[PyPI · 4.2.0 · 2026-08-07](https://pypi.org/project/langgraph-checkpoint/4.2.0/#files) · [PyPI · 4.3.0 · 2026-10-12](https://pypi.org/project/langgraph-checkpoint/4.3.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `writes_sort_key`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

在 4.3.0 的源码里，`langgraph.checkpoint.base.writes_sort_key` 是同步定义。4.2.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 4.2.0 和 4.3.0，你会在哪一步检查 `writes_sort_key` 是否可用？
