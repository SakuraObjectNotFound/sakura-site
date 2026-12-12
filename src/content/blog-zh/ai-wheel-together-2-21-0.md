---
title: "together 2.21.0 · FineTuningResource.create 增加显式参数 early_stopping_enabled"
description: "对照 together 的 2.20.0 和 2.21.0 两份 Python 发行文件，FineTuningResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/together/2.21.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.20.0 到 2.21.0 的变化

从 2.20.0 升到 2.21.0 时，先看 `together.resources.fine_tuning.FineTuningResource.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `early_stopping_enabled`, `early_stopping_patience`, `early_stopping_min_delta`, `early_stopping_warmup_evals`

## 对照发行文件

对照对象是 `together-2.20.0-py3-none-any.whl` 与 `together-2.21.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "together-2.20.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
python inspect_ai_wheel.py "together-2.21.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
```

[PyPI · 2.20.0 · 2026-06-29](https://pypi.org/project/together/2.20.0/#files) · [PyPI · 2.21.0 · 2026-06-29](https://pypi.org/project/together/2.21.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `early_stopping_enabled` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.21.0 调用 `create` 时，省略 `early_stopping_enabled` 会取什么值？你准备拿哪一项结果和 2.20.0 对照？
