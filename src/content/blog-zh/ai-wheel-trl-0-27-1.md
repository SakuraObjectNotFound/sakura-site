---
title: "trl 0.27.1 · GRPOTrainer.get_off_policy_mask 增加显式参数 sampling_per_token_logps"
description: "对照 trl 的 0.27.0 和 0.27.1 两份 Python 发行文件，GRPOTrainer.get_off_policy_mask 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "trl-0.27.0-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
python inspect_ai_wheel.py "trl-0.27.1-py3-none-any.whl" "trl.trainer.grpo_trainer.GRPOTrainer.get_off_policy_mask"
```

[PyPI · 0.27.0 · 2026-01-16](https://pypi.org/project/trl/0.27.0/#files) · [PyPI · 0.27.1 · 2026-01-24](https://pypi.org/project/trl/0.27.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.27.0 上跑通过的 `get_off_policy_mask` 调用。把原参数按 0.27.1 的签名绑定一次，查清 `sampling_per_token_logps` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会在记录里单列 `sampling_per_token_logps` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `sampling_per_token_logps`？如果拿不到这个值，调用 `get_off_policy_mask` 的流程应该在哪一步停下来？
