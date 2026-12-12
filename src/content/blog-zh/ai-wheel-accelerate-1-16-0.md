---
title: "accelerate 1.16.0 · estimate.estimate_training_usage 移除显式参数 msamp_config"
description: "对照 accelerate 的 1.15.0 和 1.16.0 两份 Python 发行文件，estimate.estimate_training_usage 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/accelerate/1.16.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.0 到 1.16.0 的变化

从 1.15.0 升到 1.16.0 时，先看 `accelerate.commands.estimate.estimate_training_usage` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `msamp_config`

## 对照发行文件

对照对象是 `accelerate-1.15.0-py3-none-any.whl` 与 `accelerate-1.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
python inspect_ai_wheel.py "accelerate-1.16.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
```

[PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files) · [PyPI · 1.16.0 · 2026-11-16](https://pypi.org/project/accelerate/1.16.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `msamp_config`，挑一个具体的值，沿着封装层追到 `estimate_training_usage`。在 1.15.0 和 1.16.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

升级到 `accelerate 1.16.0` 时，我会先在配置字典里找 `msamp_config`。`accelerate.commands.estimate.estimate_training_usage` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 1.16.0 里重放一次 `estimate_training_usage` 调用，参数 `msamp_config` 最终去了哪里？把外层封装也一起查一遍。
