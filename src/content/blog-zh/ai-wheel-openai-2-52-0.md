---
title: "openai 2.52.0 · ContentProvenanceChecks.with_streaming_response 的新定义"
description: "逐项比对 openai 2.51.0 与 2.52.0 的 Python 源文件，本次记录定位到 ContentProvenanceChecks.with_streaming_response。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/openai/2.52.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.51.0 到 2.52.0 的变化

在扫描到的源码中，`openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response` 的定义出现于 2.52.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `openai-2.51.0-py3-none-any.whl` 与 `openai-2.52.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai-2.51.0-py3-none-any.whl" "openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response"
python inspect_ai_wheel.py "openai-2.52.0-py3-none-any.whl" "openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response"
```

[PyPI · 2.51.0 · 2026-07-30](https://pypi.org/project/openai/2.51.0/#files) · [PyPI · 2.52.0 · 2026-07-31](https://pypi.org/project/openai/2.52.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `with_streaming_response`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 2.52.0 的源码里，`openai.resources.content_provenance_checks.ContentProvenanceChecks.with_streaming_response` 是同步定义。2.51.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.51.0 和 2.52.0，你会在哪一步检查 `with_streaming_response` 是否可用？
