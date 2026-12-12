---
title: "huggingface-hub 2.5.0 · HfApi.update_webhook 必填参数调整为包含 watched"
description: "对照 huggingface-hub 的 2.4.0 和 2.5.0 两份 Python 发行文件，HfApi.update_webhook 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/huggingface-hub/2.5.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
---

## 发行包里改了什么

在 `huggingface_hub.hf_api.HfApi.update_webhook` 的定义位置，可以看到这些差异。

- 新增无默认值项 · `watched`, `domains`

## 如何复核

对照对象是 `huggingface_hub-2.4.0-py3-none-any.whl` 与 `huggingface_hub-2.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "huggingface_hub-2.4.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_webhook"
```

[PyPI · 2.4.0 · 2026-10-29](https://pypi.org/project/huggingface-hub/2.4.0/#files) · [PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `watched` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
