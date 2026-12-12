---
title: "dspy 3.1.0 · Cache.load_memory_cache 增加显式参数 allow_pickle"
description: "对照 dspy 的 3.0.4 和 3.1.0 两份 Python 发行文件，Cache.load_memory_cache 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-06", "source": "https://pypi.org/project/dspy/3.1.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.0.4 到 3.1.0 的变化

从 3.0.4 升到 3.1.0 时，先看 `dspy.clients.cache.Cache.load_memory_cache` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allow_pickle`

## 对照发行文件

对照对象是 `dspy-3.0.4-py3-none-any.whl` 与 `dspy-3.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dspy-3.0.4-py3-none-any.whl" "dspy.clients.cache.Cache.load_memory_cache"
python inspect_ai_wheel.py "dspy-3.1.0-py3-none-any.whl" "dspy.clients.cache.Cache.load_memory_cache"
```

[PyPI · 3.0.4 · 2025-11-10](https://pypi.org/project/dspy/3.0.4/#files) · [PyPI · 3.1.0 · 2026-01-06](https://pypi.org/project/dspy/3.1.0/#files)

## 在项目里做一次回归测试

保留一条在 3.0.4 下通过的 `load_memory_cache` 调用，原样放到 3.1.0 里跑一遍。再按新签名给 `allow_pickle` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`dspy.clients.cache.Cache.load_memory_cache` 在 3.1.0 新增了 `allow_pickle`，并给它留了默认值。我的第一条测试会沿用 3.0.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.1.0 调用 `load_memory_cache` 时，省略 `allow_pickle` 会取什么值？你准备拿哪一项结果和 3.0.4 对照？
