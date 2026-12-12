---
title: "label-studio-sdk 2.1.3 · ProjectsClient.create 增加显式参数 annotator_column_access_grant"
description: "对照 label-studio-sdk 的 2.1.2 和 2.1.3 两份 Python 发行文件，ProjectsClient.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/label-studio-sdk/2.1.3/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.2 到 2.1.3 的变化

从 2.1.2 升到 2.1.3 时，先看 `label_studio_sdk.projects.client.ProjectsClient.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `annotator_column_access_grant`, `annotator_column_access_revoke`, `reviewer_column_access_grant`, `reviewer_column_access_revoke`

## 对照发行文件

对照对象是 `label_studio_sdk-2.1.2-py3-none-any.whl` 与 `label_studio_sdk-2.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
```

[PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files) · [PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files)

## 在项目里做一次回归测试

保留一条在 2.1.2 下通过的 `create` 调用，原样放到 2.1.3 里跑一遍。再按新签名给 `annotator_column_access_grant` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在记录里单列 `annotator_column_access_grant` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.1.3 调用 `create` 时，省略 `annotator_column_access_grant` 会取什么值？你准备拿哪一项结果和 2.1.2 对照？
