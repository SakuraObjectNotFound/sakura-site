---
title: "llama-index-workflows 2.13.0 · resource.ResourceConfig 增加显式参数 label"
description: "对照 llama-index-workflows 的 2.12.2 和 2.13.0 两份 Python 发行文件，resource.ResourceConfig 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/llama-index-workflows/2.13.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.12.2 到 2.13.0 的变化

从 2.12.2 升到 2.13.0 时，先看 `workflows.resource.ResourceConfig` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `label`, `description`

## 对照发行文件

对照对象是 `llama_index_workflows-2.12.2-py3-none-any.whl` 与 `llama_index_workflows-2.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.12.2-py3-none-any.whl" "workflows.resource.ResourceConfig"
python inspect_ai_wheel.py "llama_index_workflows-2.13.0-py3-none-any.whl" "workflows.resource.ResourceConfig"
```

[PyPI · 2.12.2 · 2026-01-15](https://pypi.org/project/llama-index-workflows/2.12.2/#files) · [PyPI · 2.13.0 · 2026-01-23](https://pypi.org/project/llama-index-workflows/2.13.0/#files)

## 在项目里做一次回归测试

保留一条在 2.12.2 下通过的 `ResourceConfig` 调用，原样放到 2.13.0 里跑一遍。再按新签名给 `label` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

`workflows.resource.ResourceConfig` 在 2.13.0 新增了 `label`，并给它留了默认值。我的第一条测试会沿用 2.12.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `workflows.resource.ResourceConfig` 的参数？从 2.12.2 升到 2.13.0 后，怎样用一次测试查明 `label` 是否仍由这一层决定？
