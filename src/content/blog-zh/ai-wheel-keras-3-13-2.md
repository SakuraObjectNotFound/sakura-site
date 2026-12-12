---
title: "keras 3.13.2 · TFSMLayer.from_config 的新定义"
description: "逐项比对 keras 3.13.1 与 3.13.2 的 Python 源文件，本次记录定位到 TFSMLayer.from_config。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/keras/3.13.2/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`keras.src.export.tfsm_layer.TFSMLayer.from_config` 的定义出现于 3.13.2，另一份 wheel 中同一路径没有对应定义。

显式形参：`config`, `custom_objects`, `safe_mode`

其中没有默认值的形参为 `config`.

## 如何复核

对照对象是 `keras-3.13.1-py3-none-any.whl` 与 `keras-3.13.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "keras-3.13.1-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
python inspect_ai_wheel.py "keras-3.13.2-py3-none-any.whl" "keras.src.export.tfsm_layer.TFSMLayer.from_config"
```

[PyPI · 3.13.1 · 2026-01-14](https://pypi.org/project/keras/3.13.1/#files) · [PyPI · 3.13.2 · 2026-01-30](https://pypi.org/project/keras/3.13.2/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会先查应用里谁引用了 `from_config`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
