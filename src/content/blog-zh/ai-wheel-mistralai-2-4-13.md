---
title: "mistralai 2.4.13 · Runs.list_runs 增加显式参数 root_execution_id"
description: "Runs.list_runs 在 mistralai 2.4.13 明列了 root_execution_id，2.4.12 的签名没列这一项。如果你手写过参数白名单，现在适合翻出来看看。"
pubDate: 2026-06-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-19", "source": "https://pypi.org/project/mistralai/2.4.13/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.4.12 到 2.4.13 的变化

从 2.4.12 升到 2.4.13 时，先看 `mistralai.client.runs.Runs.list_runs` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `root_execution_id`, `include_internal`

## 对照发行文件

对照对象是 `mistralai-2.4.12-py3-none-any.whl` 与 `mistralai-2.4.13-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mistralai-2.4.12-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
python inspect_ai_wheel.py "mistralai-2.4.13-py3-none-any.whl" "mistralai.client.runs.Runs.list_runs"
```

[PyPI · 2.4.12 · 2026-06-17](https://pypi.org/project/mistralai/2.4.12/#files) · [PyPI · 2.4.13 · 2026-06-19](https://pypi.org/project/mistralai/2.4.13/#files)

## 在项目里做一次回归测试

保留一条在 2.4.12 下通过的 `list_runs` 调用，原样放到 2.4.13 里跑一遍。再按新签名给 `root_execution_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`mistralai.client.runs.Runs.list_runs` 在 2.4.13 新增了 `root_execution_id`，并给它留了默认值。我的第一条测试会沿用 2.4.12 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `mistralai.client.runs.Runs.list_runs` 的参数？从 2.4.12 升到 2.4.13 后，怎样用一次测试查明 `root_execution_id` 是否仍由这一层决定？
