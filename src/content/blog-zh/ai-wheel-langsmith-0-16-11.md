---
title: "langsmith 0.16.11 · DataPlanesResource.create 增加显式参数 custom_hostname"
description: "给参数表拍张前后对比照，这个名字很抢镜。从 langsmith 0.16.10 升到 0.16.11，custom_hostname 出现在 DataPlanesResource.create 的显式形参里。"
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

```shell
python inspect_ai_wheel.py "langsmith-0.16.10-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
python inspect_ai_wheel.py "langsmith-0.16.11-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
```

[PyPI · 0.16.10 · 2026-12-08](https://pypi.org/project/langsmith/0.16.10/#files) · [PyPI · 0.16.11 · 2026-12-10](https://pypi.org/project/langsmith/0.16.11/#files)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`langsmith.resources.data_planes.DataPlanesResource.create` 在 0.16.11 新增了 `custom_hostname`，并给它留了默认值。我的第一条测试会沿用 0.16.10 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.16.11 调用 `create` 时，省略 `custom_hostname` 会取什么值？你准备拿哪一项结果和 0.16.10 对照？
