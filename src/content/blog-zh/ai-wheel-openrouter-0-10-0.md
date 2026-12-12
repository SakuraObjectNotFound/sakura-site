---
title: "openrouter 0.10.0 · Models.list 增加显式参数 q"
description: "对照 openrouter 的 0.9.2 和 0.10.0 两份 Python 发行文件，Models.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/openrouter/0.10.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.9.2 到 0.10.0 的变化

从 0.9.2 升到 0.10.0 时，先看 `openrouter.models_.Models.list` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `q`, `input_modalities`, `context`, `min_price`, `max_price`, `arch`, `model_authors`, `providers`, `distillable`, `zdr`, `region`

## 对照发行文件

对照对象是 `openrouter-0.9.2-py3-none-any.whl` 与 `openrouter-0.10.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-0.9.2-py3-none-any.whl" "openrouter.models_.Models.list"
python inspect_ai_wheel.py "openrouter-0.10.0-py3-none-any.whl" "openrouter.models_.Models.list"
```

[PyPI · 0.9.2 · 2026-06-11](https://pypi.org/project/openrouter/0.9.2/#files) · [PyPI · 0.10.0 · 2026-06-17](https://pypi.org/project/openrouter/0.10.0/#files)

## 在项目里做一次回归测试

保留一条在 0.9.2 下通过的 `list` 调用，原样放到 0.10.0 里跑一遍。再按新签名给 `q` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`openrouter.models_.Models.list` 在 0.10.0 新增了 `q`，并给它留了默认值。我的第一条测试会沿用 0.9.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `openrouter.models_.Models.list` 的参数？从 0.9.2 升到 0.10.0 后，怎样用一次测试查明 `q` 是否仍由这一层决定？
