---
title: "label-studio-sdk 2.1.0 · PromptsClient.compatible_projects 增加显式参数 archived"
description: "对照 label-studio-sdk 的 2.0.23 和 2.1.0 两份 Python 发行文件，PromptsClient.compatible_projects 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-15", "source": "https://pypi.org/project/label-studio-sdk/2.1.0/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `label_studio_sdk.prompts.client.PromptsClient.compatible_projects` 的定义位置，可以看到这些差异。

- 新增形参 · `archived`, `ids`, `source_interface_id`, `state`, `title`, `workspaces`

## 如何复核

对照对象是 `label_studio_sdk-2.0.23-py3-none-any.whl` 与 `label_studio_sdk-2.1.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.23-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.compatible_projects"
python inspect_ai_wheel.py "label_studio_sdk-2.1.0-py3-none-any.whl" "label_studio_sdk.prompts.client.PromptsClient.compatible_projects"
```

[PyPI · 2.0.23 · 2026-05-26](https://pypi.org/project/label-studio-sdk/2.0.23/#files) · [PyPI · 2.1.0 · 2026-07-15](https://pypi.org/project/label-studio-sdk/2.1.0/#files)

## 留给应用的一项回归练习

保留一个单轮请求和一个带前文的请求；对照输入字段、响应结构和消费端最终读到的值。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会在记录里单列 `archived` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

如果单轮样例通过，带前文的请求还会经过哪一条不同的数据路径？
