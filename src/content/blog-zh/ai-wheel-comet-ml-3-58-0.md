---
title: "comet-ml 3.58.0 · trial_save_logger.log_checkpoint 的新定义"
description: "逐项比对 comet-ml 3.57.4 与 3.58.0 的 Python 源文件，本次记录定位到 trial_save_logger.log_checkpoint。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/comet-ml/3.58.0/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.57.4 到 3.58.0 的变化

在扫描到的源码中，`comet_ml.integration.ray.trial_save_logger.log_checkpoint` 的定义出现于 3.58.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`experiment`, `name`, `directory`

其中没有默认值的形参为 `experiment`, `name`, `directory`。

## 对照发行文件

对照对象是 `comet_ml-3.57.4-py3-none-any.whl` 与 `comet_ml-3.58.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "comet_ml-3.57.4-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.integration.ray.trial_save_logger.log_checkpoint"
```

[PyPI · 3.57.4 · 2026-04-29](https://pypi.org/project/comet-ml/3.57.4/#files) · [PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `log_checkpoint`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 3.58.0 的源码里，`comet_ml.integration.ray.trial_save_logger.log_checkpoint` 是同步定义。3.57.4 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.57.4 和 3.58.0，你会在哪一步检查 `log_checkpoint` 是否可用？
