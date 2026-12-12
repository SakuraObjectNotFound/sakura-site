---
title: "timm 1.0.32 · EMO.set_grad_checkpointing 的新定义"
description: "逐项比对 timm 1.0.31 与 1.0.32 的 Python 源文件，本次记录定位到 EMO.set_grad_checkpointing。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/timm/1.0.32/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.0.31 到 1.0.32 的变化

在扫描到的源码中，`timm.models.emo.EMO.set_grad_checkpointing` 的定义出现于 1.0.32，另一份 wheel 中同一路径没有对应定义。

显式形参：`enable`

## 对照发行文件

对照对象是 `timm-1.0.31-py3-none-any.whl` 与 `timm-1.0.32-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
python inspect_ai_wheel.py "timm-1.0.32-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
```

[PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files) · [PyPI · 1.0.32 · 2026-12-08](https://pypi.org/project/timm/1.0.32/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `set_grad_checkpointing`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会先查应用里谁引用了 `set_grad_checkpointing`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 1.0.31 和 1.0.32，你会在哪一步检查 `set_grad_checkpointing` 是否可用？
