---
title: "unsloth-zoo 2026.2.1 · vllm_utils.load_lora 增加显式参数 lora_request_id"
description: "代码评审里的一道眼力题，哪一项刚有了名牌？vllm_utils.load_lora 在 unsloth-zoo 2026.2.1 明列了 lora_request_id，2026.1.4 的签名没列这一项。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/unsloth-zoo/2026.2.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2026.1.4 到 2026.2.1 的变化

从 2026.1.4 升到 2026.2.1 时，先看 `unsloth_zoo.vllm_utils.load_lora` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `lora_request_id`

## 对照发行文件

对照对象是 `unsloth_zoo-2026.1.4-py3-none-any.whl` 与 `unsloth_zoo-2026.2.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.1.4-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
```

[PyPI · 2026.1.4 · 2026-01-22](https://pypi.org/project/unsloth-zoo/2026.1.4/#files) · [PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files)

## 在项目里做一次回归测试

保留一条在 2026.1.4 下通过的 `load_lora` 调用，原样放到 2026.2.1 里跑一遍。再按新签名给 `lora_request_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`unsloth_zoo.vllm_utils.load_lora` 在 2026.2.1 新增了 `lora_request_id`，并给它留了默认值。我的第一条测试会沿用 2026.1.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2026.2.1 调用 `load_lora` 时，省略 `lora_request_id` 会取什么值？你准备拿哪一项结果和 2026.1.4 对照？
