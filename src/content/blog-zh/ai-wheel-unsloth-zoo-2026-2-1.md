---
title: "unsloth-zoo 2026.2.1 · vllm_utils.load_lora 增加显式参数 lora_request_id"
description: "对照 unsloth-zoo 的 2026.1.4 和 2026.2.1 两份 Python 发行文件，vllm_utils.load_lora 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/unsloth-zoo/2026.2.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
---

## 发行包里改了什么

在 `unsloth_zoo.vllm_utils.load_lora` 的定义位置，可以看到这些差异。

- 新增形参 · `lora_request_id`

## 如何复核

对照对象是 `unsloth_zoo-2026.1.4-py3-none-any.whl` 与 `unsloth_zoo-2026.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.1.4-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
```

[PyPI · 2026.1.4 · 2026-01-22](https://pypi.org/project/unsloth-zoo/2026.1.4/#files) · [PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files)

## 留给应用的一项回归练习

准备一份含空字段的最小文件，留存输入字节、解析后的字段和值，再做一次写回与重读。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `lora_request_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

空字符串、缺失字段和显式空值会在哪一步失去区别？
