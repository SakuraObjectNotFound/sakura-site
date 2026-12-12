---
title: "ultralytics 8.4.82 · ClassificationDataset.cache_images 的新定义"
description: "逐项比对 ultralytics 8.4.81 与 8.4.82 的 Python 源文件，本次记录定位到 ClassificationDataset.cache_images。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/ultralytics/8.4.82/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 8.4.81 到 8.4.82 的变化

在扫描到的源码中，`ultralytics.data.dataset.ClassificationDataset.cache_images` 的定义出现于 8.4.82，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `ultralytics-8.4.81-py3-none-any.whl` 与 `ultralytics-8.4.82-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "ultralytics-8.4.81-py3-none-any.whl" "ultralytics.data.dataset.ClassificationDataset.cache_images"
python inspect_ai_wheel.py "ultralytics-8.4.82-py3-none-any.whl" "ultralytics.data.dataset.ClassificationDataset.cache_images"
```

[PyPI · 8.4.81 · 2026-06-28](https://pypi.org/project/ultralytics/8.4.81/#files) · [PyPI · 8.4.82 · 2026-06-29](https://pypi.org/project/ultralytics/8.4.82/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `cache_images`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `cache_images`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 8.4.81 和 8.4.82，你会在哪一步检查 `cache_images` 是否可用？
