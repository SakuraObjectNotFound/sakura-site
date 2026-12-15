---
title: "label-studio-sdk 2.0.18 · TasksClient.create_event 增加显式参数 annotation_draft_id"
description: "复制新版示例之前，先问问旧包认不认这个名字。label-studio-sdk 2.0.17 → 2.0.18，TasksClient.create_event 新增显式参数 annotation_draft_id。"
pubDate: 2026-03-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-03", "source": "https://pypi.org/project/label-studio-sdk/2.0.18/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.0.17 到 2.0.18 的变化

从 2.0.17 升到 2.0.18 时，先看 `label_studio_sdk.tasks.client.TasksClient.create_event` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `annotation_draft_id`
- 旧版单有的形参 · `annotation_draft`

## 对照发行文件

对照对象是 `label_studio_sdk-2.0.17-py3-none-any.whl` 与 `label_studio_sdk-2.0.18-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.17-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.0.18-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.0.17 · 2026-01-23](https://pypi.org/project/label-studio-sdk/2.0.17/#files) · [PyPI · 2.0.18 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.18/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `annotation_draft`，挑一个具体的值，沿着封装层追到 `create_event`。在 2.0.17 和 2.0.18 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

升级到 `label-studio-sdk 2.0.18` 时，我会先在配置字典里找 `annotation_draft`。`label_studio_sdk.tasks.client.TasksClient.create_event` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `label_studio_sdk.tasks.client.TasksClient.create_event` 的参数？从 2.0.17 升到 2.0.18 后，怎样用一次测试查明 `annotation_draft` 是否仍由这一层决定？
