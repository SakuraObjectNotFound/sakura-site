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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.6.6-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
python inspect_ai_wheel.py "unsloth_zoo-2026.6.7-py3-none-any.whl" "unsloth_zoo.temporary_patches.lfm2_moe.patch_lfm2_moe"
```

[PyPI · 2026.6.6 · 2026-06-18](https://pypi.org/project/unsloth-zoo/2026.6.6/#files) · [PyPI · 2026.6.7 · 2026-06-22](https://pypi.org/project/unsloth-zoo/2026.6.7/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会先查应用里谁引用了 `patch_lfm2_moe`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

假如项目要同时支持 2026.6.6 和 2026.6.7，你会在哪一步检查 `patch_lfm2_moe` 是否可用？
