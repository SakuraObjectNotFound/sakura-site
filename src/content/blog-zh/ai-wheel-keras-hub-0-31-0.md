---
title: "keras-hub 0.31.0 · KerasHubTokenizer.from_pretrained 的新定义"
description: "逐项比对 keras-hub 0.30.0 与 0.31.0 的 Python 源文件，本次记录定位到 KerasHubTokenizer.from_pretrained。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-08", "source": "https://pypi.org/project/keras-hub/0.31.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained` 的定义出现于 0.31.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`path_or_repo_id`

其中没有默认值的形参为 `path_or_repo_id`.

## 如何复核

对照对象是 `keras_hub-0.30.0-py3-none-any.whl` 与 `keras_hub-0.31.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
python inspect_ai_wheel.py "keras_hub-0.31.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
```

[PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files) · [PyPI · 0.31.0 · 2026-08-08](https://pypi.org/project/keras-hub/0.31.0/#files)

## 留给应用的一项回归练习

给同一输入保留空字符串、带重音字符和末尾有空格三个变体，比较长度以及一次完整往返后的值。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会先查应用里谁引用了 `from_pretrained`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

哪个样例最容易在展示时看起来相同，却在逐字符比较时有差别？
