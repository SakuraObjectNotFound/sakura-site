---
title: "langsmith 0.10.0 · otel.get_langsmith_run_url_for_span 的新定义"
description: "逐项比对 langsmith 0.9.8 与 0.10.0 的 Python 源文件，本次记录定位到 otel.get_langsmith_run_url_for_span。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/langsmith/0.10.0/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.9.8 到 0.10.0 的变化

在扫描到的源码中，`langsmith.integrations.otel.get_langsmith_run_url_for_span` 的定义出现于 0.10.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`span`, `project_id`, `client`

其中没有默认值的形参为 `span`, `project_id`。

## 对照发行文件

对照对象是 `langsmith-0.9.8-py3-none-any.whl` 与 `langsmith-0.10.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langsmith-0.9.8-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
python inspect_ai_wheel.py "langsmith-0.10.0-py3-none-any.whl" "langsmith.integrations.otel.get_langsmith_run_url_for_span"
```

[PyPI · 0.9.8 · 2026-07-06](https://pypi.org/project/langsmith/0.9.8/#files) · [PyPI · 0.10.0 · 2026-07-08](https://pypi.org/project/langsmith/0.10.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `get_langsmith_run_url_for_span`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 0.10.0 的源码里，`langsmith.integrations.otel.get_langsmith_run_url_for_span` 是同步定义。0.9.8 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.9.8 和 0.10.0，你会在哪一步检查 `get_langsmith_run_url_for_span` 是否可用？
