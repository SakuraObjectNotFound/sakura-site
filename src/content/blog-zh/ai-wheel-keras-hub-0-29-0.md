---
title: "keras-hub 0.29.0 · Qwen3_5VisionEncoder.build 的新定义"
description: "逐项比对 keras-hub 0.28.0 与 0.29.0 的 Python 源文件，本次记录定位到 Qwen3_5VisionEncoder.build。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/keras-hub/0.29.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.28.0 到 0.29.0 的变化

在扫描到的源码中，`keras_hub.src.models.qwen3_5.qwen3_5_vision_encoder.Qwen3_5VisionEncoder.build` 的定义出现于 0.29.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`input_shape`

## 对照发行文件

对照对象是 `keras_hub-0.28.0-py3-none-any.whl` 与 `keras_hub-0.29.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras_hub-0.28.0-py3-none-any.whl" "keras_hub.src.models.qwen3_5.qwen3_5_vision_encoder.Qwen3_5VisionEncoder.build"
python inspect_ai_wheel.py "keras_hub-0.29.0-py3-none-any.whl" "keras_hub.src.models.qwen3_5.qwen3_5_vision_encoder.Qwen3_5VisionEncoder.build"
```

[PyPI · 0.28.0 · 2026-04-16](https://pypi.org/project/keras-hub/0.28.0/#files) · [PyPI · 0.29.0 · 2026-05-05](https://pypi.org/project/keras-hub/0.29.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `build`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 0.29.0 的源码里，`keras_hub.src.models.qwen3_5.qwen3_5_vision_encoder.Qwen3_5VisionEncoder.build` 是同步定义。0.28.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.28.0 和 0.29.0，你会在哪一步检查 `build` 是否可用？
