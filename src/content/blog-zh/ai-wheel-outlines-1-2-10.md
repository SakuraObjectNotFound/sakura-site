---
title: "outlines 1.2.10 · llamacpp.from_llamacpp 增加显式参数 chat_mode"
description: "对照 outlines 的 1.2.9 和 1.2.10 两份 Python 发行文件，llamacpp.from_llamacpp 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/outlines/1.2.10/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.9 到 1.2.10 的变化

从 1.2.9 升到 1.2.10 时，先看 `outlines.models.llamacpp.from_llamacpp` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `chat_mode`

## 对照发行文件

对照对象是 `outlines-1.2.9-py3-none-any.whl` 与 `outlines-1.2.10-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "outlines-1.2.9-py3-none-any.whl" "outlines.models.llamacpp.from_llamacpp"
python inspect_ai_wheel.py "outlines-1.2.10-py3-none-any.whl" "outlines.models.llamacpp.from_llamacpp"
```

[PyPI · 1.2.9 · 2025-11-24](https://pypi.org/project/outlines/1.2.9/#files) · [PyPI · 1.2.10 · 2026-02-06](https://pypi.org/project/outlines/1.2.10/#files)

## 在项目里做一次回归测试

保留一条在 1.2.9 下通过的 `from_llamacpp` 调用，原样放到 1.2.10 里跑一遍。再按新签名给 `chat_mode` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`outlines.models.llamacpp.from_llamacpp` 在 1.2.10 新增了 `chat_mode`，并给它留了默认值。我的第一条测试会沿用 1.2.9 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.2.10 调用 `from_llamacpp` 时，省略 `chat_mode` 会取什么值？你准备拿哪一项结果和 1.2.9 对照？
