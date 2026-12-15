---
title: "trl 1.11.0 · VLLMClient.chat 增加显式参数 max_concurrent_requests"
description: "签名变长了一点，调用时要不要多写一项？trl 1.10.0 → 1.11.0，VLLMClient.chat 新增显式参数 max_concurrent_requests。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/trl/1.11.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.10.0 到 1.11.0 的变化

从 1.10.0 升到 1.11.0 时，先看 `trl.generation.vllm_client.VLLMClient.chat` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `max_concurrent_requests`

## 对照发行文件

对照对象是 `trl-1.10.0-py3-none-any.whl` 与 `trl-1.11.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.10.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.11.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 1.10.0 · 2026-08-13](https://pypi.org/project/trl/1.10.0/#files) · [PyPI · 1.11.0 · 2026-08-26](https://pypi.org/project/trl/1.11.0/#files)

## 在项目里做一次回归测试

保留一条在 1.10.0 下通过的 `chat` 调用，原样放到 1.11.0 里跑一遍。再按新签名给 `max_concurrent_requests` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`trl.generation.vllm_client.VLLMClient.chat` 在 1.11.0 新增了 `max_concurrent_requests`，并给它留了默认值。我的第一条测试会沿用 1.10.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.11.0 调用 `chat` 时，省略 `max_concurrent_requests` 会取什么值？你准备拿哪一项结果和 1.10.0 对照？
