---
title: "together 2.37.0 · StorageResource.create 增加显式参数 instance_cluster_id"
description: "对照 together 的 2.36.0 和 2.37.0 两份 Python 发行文件，StorageResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/together/2.37.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.36.0 到 2.37.0 的变化

从 2.36.0 升到 2.37.0 时，先看 `together.resources.beta.clusters.storage.StorageResource.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `instance_cluster_id`

## 对照发行文件

对照对象是 `together-2.36.0-py3-none-any.whl` 与 `together-2.37.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "together-2.36.0-py3-none-any.whl" "together.resources.beta.clusters.storage.StorageResource.create"
python inspect_ai_wheel.py "together-2.37.0-py3-none-any.whl" "together.resources.beta.clusters.storage.StorageResource.create"
```

[PyPI · 2.36.0 · 2026-09-23](https://pypi.org/project/together/2.36.0/#files) · [PyPI · 2.37.0 · 2026-09-25](https://pypi.org/project/together/2.37.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会在记录里单列 `instance_cluster_id` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.37.0 调用 `create` 时，省略 `instance_cluster_id` 会取什么值？你准备拿哪一项结果和 2.36.0 对照？
