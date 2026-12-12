---
title: "ultralytics 8.4.43 · utils.convert_ndjson_to_yolo_if_needed 的新定义"
description: "逐项比对 ultralytics 8.4.42 与 8.4.43 的 Python 源文件，本次记录定位到 utils.convert_ndjson_to_yolo_if_needed。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-04-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-28", "source": "https://pypi.org/project/ultralytics/8.4.43/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.4.42 到 8.4.43 的变化

在扫描到的源码中，`ultralytics.data.utils.convert_ndjson_to_yolo_if_needed` 的定义出现于 8.4.43，另一份 wheel 中同一路径没有对应定义。

显式形参：`data`

其中没有默认值的形参为 `data`。

## 对照发行文件

对照对象是 `ultralytics-8.4.42-py3-none-any.whl` 与 `ultralytics-8.4.43-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "ultralytics-8.4.42-py3-none-any.whl" "ultralytics.data.utils.convert_ndjson_to_yolo_if_needed"
python inspect_ai_wheel.py "ultralytics-8.4.43-py3-none-any.whl" "ultralytics.data.utils.convert_ndjson_to_yolo_if_needed"
```

[PyPI · 8.4.42 · 2026-04-27](https://pypi.org/project/ultralytics/8.4.42/#files) · [PyPI · 8.4.43 · 2026-04-28](https://pypi.org/project/ultralytics/8.4.43/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `convert_ndjson_to_yolo_if_needed`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

在 8.4.43 的源码里，`ultralytics.data.utils.convert_ndjson_to_yolo_if_needed` 是同步定义。8.4.42 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 8.4.42 和 8.4.43，你会在哪一步检查 `convert_ndjson_to_yolo_if_needed` 是否可用？
