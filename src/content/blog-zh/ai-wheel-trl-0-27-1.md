---
title: "trl 0.27.1 · GRPOTrainer.get_off_policy_mask 增加显式参数 sampling_per_token_logps"
description: "GRPOTrainer.get_off_policy_mask 在 trl 0.27.1 明列了 sampling_per_token_logps，0.27.0 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
pubDate: 2026-01-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-24", "source": "https://pypi.org/project/trl/0.27.1/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.27.0 到 0.27.1 的变化

从 0.27.0 升到 0.27.1 时，先看 `trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `sampling_per_token_logps`
- 旧版单有的形参 · `old_per_token_logps`
- 新增无默认值项 · `sampling_per_token_logps`
- 旧版单有的无默认值项 · `old_per_token_logps`

## 对照发行文件

对照对象是 `trl-0.27.0-py3-none-any.whl` 与 `trl-0.27.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-0.27.0-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
python inspect_ai_wheel.py "trl-0.27.1-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
```

[PyPI · 0.27.0 · 2026-01-16](https://pypi.org/project/trl/0.27.0/#files) · [PyPI · 0.27.1 · 2026-01-24](https://pypi.org/project/trl/0.27.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.27.0 上跑通过的 `get_off_policy_mask` 调用。把原参数按 0.27.1 的签名绑定一次，查清 `sampling_per_token_logps` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` 在 0.27.1 要求提供 `sampling_per_token_logps`，而 0.27.0 里的 `old_per_token_logps` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask` 的参数？从 0.27.0 升到 0.27.1 后，怎样用一次测试查明 `sampling_per_token_logps` 是否仍由这一层决定？
