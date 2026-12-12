---
title: "label-studio-sdk 2.1.3 · ProjectsClient.create 增加显式参数 annotator_column_access_grant"
description: "对照 label-studio-sdk 的 2.1.2 和 2.1.3 两份 Python 发行文件，ProjectsClient.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/label-studio-sdk/2.1.3/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
---

## 发行包里改了什么

在 `label_studio_sdk.projects.client.ProjectsClient.create` 的定义位置，可以看到这些差异。

- 新增形参 · `annotator_column_access_grant`, `annotator_column_access_revoke`, `reviewer_column_access_grant`, `reviewer_column_access_revoke`

## 如何复核

对照对象是 `label_studio_sdk-2.1.2-py3-none-any.whl` 与 `label_studio_sdk-2.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
```

[PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files) · [PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files)

## 留给应用的一项回归练习

准备空结果与两页结果各一份，在本地样例里记录返回条数、次序以及终止条件。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `annotator_column_access_grant` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

第二页没有记录时，调用方用哪个信号决定结束？
