---
title: "numpyro 0.20.1 · util.progress_bar_factory 增加显式参数 progress_rate"
description: "对照 numpyro 的 0.20.0 和 0.20.1 两份 Python 发行文件，util.progress_bar_factory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/numpyro/0.20.1/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.20.0 到 0.20.1 的变化

从 0.20.0 升到 0.20.1 时，先看 `numpyro.util.progress_bar_factory` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `progress_rate`
- 新增无默认值项 · `progress_rate`

## 对照发行文件

对照对象是 `numpyro-0.20.0-py3-none-any.whl` 与 `numpyro-0.20.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.util.progress_bar_factory"
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.util.progress_bar_factory"
```

[PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files) · [PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files)

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在 `numpyro.util.progress_bar_factory` 的测试里保留一次省略 `progress_rate` 的调用。0.20.0 的签名没有要求提供它，0.20.1 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `progress_rate`？如果拿不到这个值，调用 `progress_bar_factory` 的流程应该在哪一步停下来？
