---
title: "openai 2.24.0 · Responses.compact 增加显式参数 prompt_cache_key"
description: "从 openai 2.23.0 升到 2.24.0，prompt_cache_key 出现在 Responses.compact 的显式形参里。把两版签名叠在一起，这个名字就冒出来了。"
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/openai/2.24.0/#files", "publisher": "openai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.23.0 到 2.24.0 的变化

从 2.23.0 升到 2.24.0 时，先看 `openai.resources.responses.responses.Responses.compact` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `prompt_cache_key`

## 对照发行文件

对照对象是 `openai-2.23.0-py3-none-any.whl` 与 `openai-2.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai-2.23.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
python inspect_ai_wheel.py "openai-2.24.0-py3-none-any.whl" "openai.resources.responses.responses.Responses.compact"
```

[PyPI · 2.23.0 · 2026-02-24](https://pypi.org/project/openai/2.23.0/#files) · [PyPI · 2.24.0 · 2026-02-24](https://pypi.org/project/openai/2.24.0/#files)

## 在项目里做一次回归测试

保留一条在 2.23.0 下通过的 `compact` 调用，原样放到 2.24.0 里跑一遍。再按新签名给 `prompt_cache_key` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`openai.resources.responses.responses.Responses.compact` 在 2.24.0 新增了 `prompt_cache_key`，并给它留了默认值。我的第一条测试会沿用 2.23.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.24.0 调用 `compact` 时，省略 `prompt_cache_key` 会取什么值？你准备拿哪一项结果和 2.23.0 对照？
