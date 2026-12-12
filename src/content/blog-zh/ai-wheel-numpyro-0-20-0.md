---
title: "numpyro 0.20.0 · LeftTruncatedDistribution.cdf 的新定义"
description: "逐项比对 numpyro 0.19.0 与 0.20.0 的 Python 源文件，本次记录定位到 LeftTruncatedDistribution.cdf。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-30", "source": "https://pypi.org/project/numpyro/0.20.0/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.19.0 到 0.20.0 的变化

在扫描到的源码中，`numpyro.distributions.truncated.LeftTruncatedDistribution.cdf` 的定义出现于 0.20.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`value`

其中没有默认值的形参为 `value`。

## 对照发行文件

对照对象是 `numpyro-0.19.0-py3-none-any.whl` 与 `numpyro-0.20.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "numpyro-0.19.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.distributions.truncated.LeftTruncatedDistribution.cdf"
```

[PyPI · 0.19.0 · 2025-08-05](https://pypi.org/project/numpyro/0.19.0/#files) · [PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `cdf`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 0.20.0 的源码里，`numpyro.distributions.truncated.LeftTruncatedDistribution.cdf` 是同步定义。0.19.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.19.0 和 0.20.0，你会在哪一步检查 `cdf` 是否可用？
