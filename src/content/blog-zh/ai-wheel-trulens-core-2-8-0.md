---
title: "trulens-core 2.8.0 · RunDaoBase.list_all_runs 的新定义"
description: "逐项比对 trulens-core 2.7.2 与 2.8.0 的 Python 源文件，本次记录定位到 RunDaoBase.list_all_runs。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/trulens-core/2.8.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.7.2 到 2.8.0 的变化

在扫描到的源码中，`trulens.core.dao.run.RunDaoBase.list_all_runs` 的定义出现于 2.8.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`object_name`, `object_type`

其中没有默认值的形参为 `object_name`, `object_type`。

## 对照发行文件

对照对象是 `trulens_core-2.7.2-py3-none-any.whl` 与 `trulens_core-2.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trulens_core-2.7.2-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
python inspect_ai_wheel.py "trulens_core-2.8.0-py3-none-any.whl" "trulens.core.dao.run.RunDaoBase.list_all_runs"
```

[PyPI · 2.7.2 · 2026-04-09](https://pypi.org/project/trulens-core/2.7.2/#files) · [PyPI · 2.8.0 · 2026-04-30](https://pypi.org/project/trulens-core/2.8.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `list_all_runs`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

在 2.8.0 的源码里，`trulens.core.dao.run.RunDaoBase.list_all_runs` 是同步定义。2.7.2 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.7.2 和 2.8.0，你会在哪一步检查 `list_all_runs` 是否可用？
