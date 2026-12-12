---
title: "flax 0.12.12 · Module.sow 增加显式参数 capture_noop"
description: "对照 flax 的 0.12.10 和 0.12.12 两份 Python 发行文件，Module.sow 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-27", "source": "https://pypi.org/project/flax/0.12.12/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.10 到 0.12.12 的变化

从 0.12.10 升到 0.12.12 时，先看 `flax.nnx.module.Module.sow` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `capture_noop`

## 对照发行文件

对照对象是 `flax-0.12.10-py3-none-any.whl` 与 `flax-0.12.12-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.module.Module.sow"
python inspect_ai_wheel.py "flax-0.12.12-py3-none-any.whl" "flax.nnx.module.Module.sow"
```

[PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files) · [PyPI · 0.12.12 · 2026-10-27](https://pypi.org/project/flax/0.12.12/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`flax.nnx.module.Module.sow` 在 0.12.12 新增了 `capture_noop`，并给它留了默认值。我的第一条测试会沿用 0.12.10 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.12.12 调用 `sow` 时，省略 `capture_noop` 会取什么值？你准备拿哪一项结果和 0.12.10 对照？
