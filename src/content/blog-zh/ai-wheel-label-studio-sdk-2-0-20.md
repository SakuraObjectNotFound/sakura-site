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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.0.19-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
python inspect_ai_wheel.py "label_studio_sdk-2.0.20-py3-none-any.whl" "label_studio_sdk.workspaces.members.bulk.client.BulkClient.delete"
```

[PyPI · 2.0.19 · 2026-03-03](https://pypi.org/project/label-studio-sdk/2.0.19/#files) · [PyPI · 2.0.20 · 2026-04-13](https://pypi.org/project/label-studio-sdk/2.0.20/#files)

## 在项目里做一次回归测试

保留一条在 2.0.19 下通过的 `delete` 调用，原样放到 2.0.20 里跑一遍。再按新签名给 `all_` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `all_` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.0.20 调用 `delete` 时，省略 `all_` 会取什么值？你准备拿哪一项结果和 2.0.19 对照？
