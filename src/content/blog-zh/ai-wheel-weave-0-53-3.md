---
title: "weave 0.53.3 · WeaveClient.add_cost 增加显式参数 cache_read_input_token_cost"
description: "如果你手写过参数白名单，现在适合翻出来看看。WeaveClient.add_cost 在 weave 0.53.3 明列了 cache_read_input_token_cost，0.53.2 的签名没列这一项。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/weave/0.53.3/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.53.2 到 0.53.3 的变化

从 0.53.2 升到 0.53.3 时，先看 `weave.trace.weave_client.WeaveClient.add_cost` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `cache_read_input_token_cost`, `cache_creation_input_token_cost`

## 对照发行文件

对照对象是 `weave-0.53.2-py3-none-any.whl` 与 `weave-0.53.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weave-0.53.2-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
python inspect_ai_wheel.py "weave-0.53.3-py3-none-any.whl" "weave.trace.weave_client.WeaveClient.add_cost"
```

[PyPI · 0.53.2 · 2026-07-16](https://pypi.org/project/weave/0.53.2/#files) · [PyPI · 0.53.3 · 2026-07-27](https://pypi.org/project/weave/0.53.3/#files)

## 在项目里做一次回归测试

保留一条在 0.53.2 下通过的 `add_cost` 调用，原样放到 0.53.3 里跑一遍。再按新签名给 `cache_read_input_token_cost` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`weave.trace.weave_client.WeaveClient.add_cost` 在 0.53.3 新增了 `cache_read_input_token_cost`，并给它留了默认值。我的第一条测试会沿用 0.53.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `weave.trace.weave_client.WeaveClient.add_cost` 的参数？从 0.53.2 升到 0.53.3 后，怎样用一次测试查明 `cache_read_input_token_cost` 是否仍由这一层决定？
