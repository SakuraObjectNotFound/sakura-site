---
title: "keras 3.13.2 · TFSMLayer.from_config 的新定义"
description: "逐项比对 keras 3.13.1 与 3.13.2 的 Python 源文件，本次记录定位到 TFSMLayer.from_config。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/keras/3.13.2/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.13.1 到 3.13.2 的变化

在扫描到的源码中，`keras.src.export.tfsm_layer.TFSMLayer.from_config` 的定义出现于 3.13.2，另一份 wheel 中同一路径没有对应定义。

显式形参：`config`, `custom_objects`, `safe_mode`

其中没有默认值的形参为 `config`。

## 对照发行文件

对照对象是 `keras-3.13.1-py3-none-any.whl` 与 `keras-3.13.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras-3.13.1-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
python inspect_ai_wheel.py "keras-3.13.2-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
```

[PyPI · 3.13.1 · 2026-01-14](https://pypi.org/project/keras/3.13.1/#files) · [PyPI · 3.13.2 · 2026-01-30](https://pypi.org/project/keras/3.13.2/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `from_config`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 3.13.2 的源码里，`keras.src.export.tfsm_layer.TFSMLayer.from_config` 是同步定义。3.13.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 3.13.1 和 3.13.2，你会在哪一步检查 `from_config` 是否可用？
