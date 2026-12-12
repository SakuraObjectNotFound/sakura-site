---
title: "openai 3.60.0 · Responses.compact 增加显式参数 safety_identifier"
description: "对照 openai 的 3.59.0 和 3.60.0 两份 Python 发行文件，Responses.compact 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/openai/3.60.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.59.0 到 3.60.0 的变化

从 3.59.0 升到 3.60.0 时，先看 `openai.resources.responses.responses.Responses.compact` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `safety_identifier`

## 对照发行文件

对照对象是 `openai-3.59.0-py3-none-any.whl` 与 `openai-3.60.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai-3.59.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-3.60.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 3.59.0 · 2026-11-24](https://pypi.org/project/openai/3.59.0/#files) · [PyPI · 3.60.0 · 2026-11-26](https://pypi.org/project/openai/3.60.0/#files)

## 在项目里做一次回归测试

保留一条在 3.59.0 下通过的 `compact` 调用，原样放到 3.60.0 里跑一遍。再按新签名给 `safety_identifier` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

`openai.resources.responses.responses.Responses.compact` 在 3.60.0 新增了 `safety_identifier`，并给它留了默认值。我的第一条测试会沿用 3.59.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.60.0 调用 `compact` 时，省略 `safety_identifier` 会取什么值？你准备拿哪一项结果和 3.59.0 对照？
