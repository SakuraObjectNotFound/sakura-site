---
title: "cohere 5.20.6 · Client.embed 增加显式参数 output_dimension"
description: "Client.embed 在 cohere 5.20.6 明列了 output_dimension，5.20.5 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/cohere/5.20.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 5.20.5 到 5.20.6 的变化

从 5.20.5 升到 5.20.6 时，先看 `cohere.manually_maintained.cohere_aws.client.Client.embed` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `output_dimension`, `embedding_types`

## 对照发行文件

对照对象是 `cohere-5.20.5-py3-none-any.whl` 与 `cohere-5.20.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "cohere-5.20.5-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
python inspect_ai_wheel.py "cohere-5.20.6-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
```

[PyPI · 5.20.5 · 2026-02-11](https://pypi.org/project/cohere/5.20.5/#files) · [PyPI · 5.20.6 · 2026-02-18](https://pypi.org/project/cohere/5.20.6/#files)

## 在项目里做一次回归测试

保留一条在 5.20.5 下通过的 `embed` 调用，原样放到 5.20.6 里跑一遍。再按新签名给 `output_dimension` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`cohere.manually_maintained.cohere_aws.client.Client.embed` 在 5.20.6 新增了 `output_dimension`，并给它留了默认值。我的第一条测试会沿用 5.20.5 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `cohere.manually_maintained.cohere_aws.client.Client.embed` 的参数？从 5.20.5 升到 5.20.6 后，怎样用一次测试查明 `output_dimension` 是否仍由这一层决定？
