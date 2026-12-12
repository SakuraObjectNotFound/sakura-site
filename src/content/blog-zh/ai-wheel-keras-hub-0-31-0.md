---
title: "keras-hub 0.31.0 · KerasHubTokenizer.from_pretrained 的新定义"
description: "逐项比对 keras-hub 0.30.0 与 0.31.0 的 Python 源文件，本次记录定位到 KerasHubTokenizer.from_pretrained。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-08", "source": "https://pypi.org/project/keras-hub/0.31.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.30.0 到 0.31.0 的变化

在扫描到的源码中，`keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained` 的定义出现于 0.31.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`path_or_repo_id`

其中没有默认值的形参为 `path_or_repo_id`。

## 对照发行文件

对照对象是 `keras_hub-0.30.0-py3-none-any.whl` 与 `keras_hub-0.31.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
python inspect_ai_wheel.py "keras_hub-0.31.0-py3-none-any.whl" "keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained"
```

[PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files) · [PyPI · 0.31.0 · 2026-08-08](https://pypi.org/project/keras-hub/0.31.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `from_pretrained`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

在 0.31.0 的源码里，`keras_hub.src.vllm.tokenizer.KerasHubTokenizer.from_pretrained` 是同步定义。0.30.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.30.0 和 0.31.0，你会在哪一步检查 `from_pretrained` 是否可用？
