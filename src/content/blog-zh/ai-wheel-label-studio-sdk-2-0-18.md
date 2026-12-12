---
title: "label-studio-sdk 2.0.18 · TasksClient.create_event 增加显式参数 annotation_draft_id"
description: "对照 label-studio-sdk 的 2.0.17 和 2.0.18 两份 Python 发行文件，TasksClient.create_event 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.17-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
python inspect_ai_wheel.py "label_studio_sdk-2.0.18-py3-none-any.whl" "label_studio_sdk.tasks.client.TasksClient.create_event"
```

[PyPI · 2.0.17 · 2026-01-23](https://pypi.org/project/label-studio-sdk/2.0.17/#files) · [PyPI · 2.0.18 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.18/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `annotation_draft`，挑一个具体的值，沿着封装层追到 `create_event`。在 2.0.17 和 2.0.18 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `annotation_draft_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

在 2.0.18 里重放一次 `create_event` 调用，参数 `annotation_draft` 最终去了哪里？把外层封装也一起查一遍。
