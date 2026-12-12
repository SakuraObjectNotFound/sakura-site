---
title: "deepeval 4.3.0 · OpenAIModel.generate_samples 增加显式参数 audio"
description: "对照 deepeval 的 4.2.9 和 4.3.0 两份 Python 发行文件，OpenAIModel.generate_samples 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/deepeval/4.3.0/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.2.9 到 4.3.0 的变化

从 4.2.9 升到 4.3.0 时，先看 `deepeval.models.llms.openai_model.OpenAIModel.generate_samples` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `audio`

## 对照发行文件

对照对象是 `deepeval-4.2.9-py3-none-any.whl` 与 `deepeval-4.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "deepeval-4.2.9-py3-none-any.whl" "deepeval.models.llms.openai_model.OpenAIModel.generate_samples"
python inspect_ai_wheel.py "deepeval-4.3.0-py3-none-any.whl" "deepeval.models.llms.openai_model.OpenAIModel.generate_samples"
```

[PyPI · 4.2.9 · 2026-10-15](https://pypi.org/project/deepeval/4.2.9/#files) · [PyPI · 4.3.0 · 2026-10-15](https://pypi.org/project/deepeval/4.3.0/#files)

## 在项目里做一次回归测试

保留一条在 4.2.9 下通过的 `generate_samples` 调用，原样放到 4.3.0 里跑一遍。再按新签名给 `audio` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `audio` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 4.3.0 调用 `generate_samples` 时，省略 `audio` 会取什么值？你准备拿哪一项结果和 4.2.9 对照？
