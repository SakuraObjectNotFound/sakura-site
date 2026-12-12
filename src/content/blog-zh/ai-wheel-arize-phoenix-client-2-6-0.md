---
title: "arize-phoenix-client 2.6.0 · Datasets.create_dataset 增加显式参数 split_key"
description: "对照 arize-phoenix-client 的 2.5.0 和 2.6.0 两份 Python 发行文件，Datasets.create_dataset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/arize-phoenix-client/2.6.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.0 到 2.6.0 的变化

从 2.5.0 升到 2.6.0 时，先看 `phoenix.client.resources.datasets.Datasets.create_dataset` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `split_key`, `example_id_key`

## 对照发行文件

对照对象是 `arize_phoenix_client-2.5.0-py3-none-any.whl` 与 `arize_phoenix_client-2.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.5.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-2.6.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 2.5.0 · 2026-04-25](https://pypi.org/project/arize-phoenix-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-04-29](https://pypi.org/project/arize-phoenix-client/2.6.0/#files)

## 在项目里做一次回归测试

保留一条在 2.5.0 下通过的 `create_dataset` 调用，原样放到 2.6.0 里跑一遍。再按新签名给 `split_key` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`phoenix.client.resources.datasets.Datasets.create_dataset` 在 2.6.0 新增了 `split_key`，并给它留了默认值。我的第一条测试会沿用 2.5.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `phoenix.client.resources.datasets.Datasets.create_dataset` 的参数？从 2.5.0 升到 2.6.0 后，怎样用一次测试查明 `split_key` 是否仍由这一层决定？
