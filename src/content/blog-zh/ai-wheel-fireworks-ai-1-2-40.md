---
title: "fireworks-ai 1.2.40 · FiretitanTrainingClient.optim_step 增加显式参数 optim_params"
description: "对照 fireworks-ai 的 1.2.39 和 1.2.40 两份 Python 发行文件，FiretitanTrainingClient.optim_step 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/fireworks-ai/1.2.40/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.39 到 1.2.40 的变化

从 1.2.39 升到 1.2.40 时，先看 `fireworks.training.sdk.client.FiretitanTrainingClient.optim_step` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `optim_params`
- 旧版单有的无默认值项 · `adam_params`

## 对照发行文件

对照对象是 `fireworks_ai-1.2.39-py3-none-any.whl` 与 `fireworks_ai-1.2.40-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.39-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
python inspect_ai_wheel.py "fireworks_ai-1.2.40-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
```

[PyPI · 1.2.39 · 2026-11-26](https://pypi.org/project/fireworks-ai/1.2.39/#files) · [PyPI · 1.2.40 · 2026-11-30](https://pypi.org/project/fireworks-ai/1.2.40/#files)

## 在项目里做一次回归测试

保留一条在 1.2.39 下通过的 `optim_step` 调用，原样放到 1.2.40 里跑一遍。再按新签名给 `optim_params` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `optim_params` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.2.40 调用 `optim_step` 时，省略 `optim_params` 会取什么值？你准备拿哪一项结果和 1.2.39 对照？
