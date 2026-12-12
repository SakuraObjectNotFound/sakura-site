---
title: "unsloth-zoo 2026.6.7 · lfm2_moe.patch_lfm2_moe 的新定义"
description: "逐项比对 unsloth-zoo 2026.6.6 与 2026.6.7 的 Python 源文件，本次记录定位到 lfm2_moe.patch_lfm2_moe。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-06-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-22", "source": "https://pypi.org/project/unsloth-zoo/2026.6.7/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.6.6 到 2026.6.7 的变化

在扫描到的源码中，`unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe` 的定义出现于 2026.6.7，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `unsloth_zoo-2026.6.6-py3-none-any.whl` 与 `unsloth_zoo-2026.6.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.6.6-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
python inspect_ai_wheel.py "unsloth_zoo-2026.6.7-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
```

[PyPI · 2026.6.6 · 2026-06-18](https://pypi.org/project/unsloth-zoo/2026.6.6/#files) · [PyPI · 2026.6.7 · 2026-06-22](https://pypi.org/project/unsloth-zoo/2026.6.7/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

在 2026.6.7 的源码里，`unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe` 是同步定义。2026.6.6 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2026.6.6 和 2026.6.7，你会在哪一步检查 `patch_lfm2_moe` 是否可用？
