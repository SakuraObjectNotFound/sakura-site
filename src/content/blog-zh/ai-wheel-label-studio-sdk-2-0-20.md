---
title: "label-studio-sdk 2.0.20 · BulkClient.delete 增加显式参数 all_"
description: "对照 label-studio-sdk 的 2.0.19 和 2.0.20 两份 Python 发行文件，BulkClient.delete 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-13", "source": "https://pypi.org/project/label-studio-sdk/2.0.20/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.0.19 到 2.0.20 的变化

从 2.0.19 升到 2.0.20 时，先看 `label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `all_`, `excluded`, `ids`, `included`, `search`

## 对照发行文件

对照对象是 `label_studio_sdk-2.0.19-py3-none-any.whl` 与 `label_studio_sdk-2.0.20-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.19-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
python inspect_ai_wheel.py "label_studio_sdk-2.0.20-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
```

[PyPI · 2.0.19 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.19/#files) · [PyPI · 2.0.20 · 2026-04-13](https://pypi.org/project/label-studio-sdk/2.0.20/#files)

## 在项目里做一次回归测试

保留一条在 2.0.19 下通过的 `delete` 调用，原样放到 2.0.20 里跑一遍。再按新签名给 `all_` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete` 在 2.0.20 新增了 `all_`，并给它留了默认值。我的第一条测试会沿用 2.0.19 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete` 的参数？从 2.0.19 升到 2.0.20 后，怎样用一次测试查明 `all_` 是否仍由这一层决定？
