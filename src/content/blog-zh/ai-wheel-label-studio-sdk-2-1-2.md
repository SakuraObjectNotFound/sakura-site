---
title: "label-studio-sdk 2.1.2 · TasksClient.create_event 增加显式参数 annotation_draft"
description: "对照 label-studio-sdk 的 2.1.1 和 2.1.2 两份 Python 发行文件，TasksClient.create_event 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/label-studio-sdk/2.1.2/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.1 到 2.1.2 的变化

从 2.1.1 升到 2.1.2 时，先看 `label_studio_sdk.tasks.client.TasksClient.create_event` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `annotation_draft`

## 对照发行文件

对照对象是 `label_studio_sdk-2.1.1-py3-none-any.whl` 与 `label_studio_sdk-2.1.2-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.1-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.1.1 · 2026-08-10](https://pypi.org/project/label-studio-sdk/2.1.1/#files) · [PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files)

## 在项目里做一次回归测试

保留一条在 2.1.1 下通过的 `create_event` 调用，原样放到 2.1.2 里跑一遍。再按新签名给 `annotation_draft` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`label_studio_sdk.tasks.client.TasksClient.create_event` 在 2.1.2 新增了 `annotation_draft`，并给它留了默认值。我的第一条测试会沿用 2.1.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.1.2 调用 `create_event` 时，省略 `annotation_draft` 会取什么值？你准备拿哪一项结果和 2.1.1 对照？
