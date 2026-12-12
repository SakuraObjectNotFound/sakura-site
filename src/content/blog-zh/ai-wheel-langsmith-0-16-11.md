---
title: "langsmith 0.16.11 · DataPlanesResource.create 增加显式参数 custom_hostname"
description: "对照 langsmith 的 0.16.10 和 0.16.11 两份 Python 发行文件，DataPlanesResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langsmith/0.16.11/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.16.10 到 0.16.11 的变化

从 0.16.10 升到 0.16.11 时，先看 `langsmith.resources.data_planes.DataPlanesResource.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `custom_hostname`

## 对照发行文件

对照对象是 `langsmith-0.16.10-py3-none-any.whl` 与 `langsmith-0.16.11-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "langsmith-0.16.10-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
python inspect_ai_wheel.py "langsmith-0.16.11-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
```

[PyPI · 0.16.10 · 2026-12-08](https://pypi.org/project/langsmith/0.16.10/#files) · [PyPI · 0.16.11 · 2026-12-10](https://pypi.org/project/langsmith/0.16.11/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会在记录里单列 `custom_hostname` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.16.11 调用 `create` 时，省略 `custom_hostname` 会取什么值？你准备拿哪一项结果和 0.16.10 对照？
