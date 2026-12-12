---
title: "crewai 1.15.33 · InternalInstructor.to_pydantic_with_completion 的新定义"
description: "逐项比对 crewai 1.15.32 与 1.15.33 的 Python 源文件，本次记录定位到 InternalInstructor.to_pydantic_with_completion。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/crewai/1.15.33/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.32 到 1.15.33 的变化

在扫描到的源码中，`crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion` 的定义出现于 1.15.33，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `crewai-1.15.32-py3-none-any.whl` 与 `crewai-1.15.33-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "crewai-1.15.32-py3-none-any.whl" "crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion"
python inspect_ai_wheel.py "crewai-1.15.33-py3-none-any.whl" "crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion"
```

[PyPI · 1.15.32 · 2026-10-27](https://pypi.org/project/crewai/1.15.32/#files) · [PyPI · 1.15.33 · 2026-10-28](https://pypi.org/project/crewai/1.15.33/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `to_pydantic_with_completion`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

在 1.15.33 的源码里，`crewai.utilities.internal_instructor.InternalInstructor.to_pydantic_with_completion` 是同步定义。1.15.32 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 1.15.32 和 1.15.33，你会在哪一步检查 `to_pydantic_with_completion` 是否可用？
