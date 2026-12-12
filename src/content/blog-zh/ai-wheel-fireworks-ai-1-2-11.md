---
title: "fireworks-ai 1.2.11 · DeploymentSampler.async_completions_stream 增加显式参数 prompt_cache_key"
description: "对照 fireworks-ai 的 1.2.10 和 1.2.11 两份 Python 发行文件，DeploymentSampler.async_completions_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/fireworks-ai/1.2.11/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.10 到 1.2.11 的变化

从 1.2.10 升到 1.2.11 时，先看 `fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `prompt_cache_key`, `additional_headers_snapshot`

## 对照发行文件

对照对象是 `fireworks_ai-1.2.10-py3-none-any.whl` 与 `fireworks_ai-1.2.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.10-py3-none-any.whl" "fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream"
python inspect_ai_wheel.py "fireworks_ai-1.2.11-py3-none-any.whl" "fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream"
```

[PyPI · 1.2.10 · 2026-08-30](https://pypi.org/project/fireworks-ai/1.2.10/#files) · [PyPI · 1.2.11 · 2026-08-31](https://pypi.org/project/fireworks-ai/1.2.11/#files)

## 在项目里做一次回归测试

保留一条在 1.2.10 下通过的 `async_completions_stream` 调用，原样放到 1.2.11 里跑一遍。再按新签名给 `prompt_cache_key` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream` 在 1.2.11 新增了 `prompt_cache_key`，并给它留了默认值。我的第一条测试会沿用 1.2.10 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `fireworks.training.sdk.sampling.DeploymentSampler.async_completions_stream` 的参数？从 1.2.10 升到 1.2.11 后，怎样用一次测试查明 `prompt_cache_key` 是否仍由这一层决定？
