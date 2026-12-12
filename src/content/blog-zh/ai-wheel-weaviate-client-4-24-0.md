---
title: "weaviate-client 4.24.0 · Permissions.backup 增加显式参数 read"
description: "对照 weaviate-client 的 4.23.1 和 4.24.0 两份 Python 发行文件，Permissions.backup 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/weaviate-client/4.24.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.23.1 到 4.24.0 的变化

从 4.23.1 升到 4.24.0 时，先看 `weaviate.rbac.models.Permissions.backup` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `read`

## 对照发行文件

对照对象是 `weaviate_client-4.23.1-py3-none-any.whl` 与 `weaviate_client-4.24.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weaviate_client-4.23.1-py3-none-any.whl" "weaviate.rbac.models.Permissions.backup"
python inspect_ai_wheel.py "weaviate_client-4.24.0-py3-none-any.whl" "weaviate.rbac.models.Permissions.backup"
```

[PyPI · 4.23.1 · 2026-09-07](https://pypi.org/project/weaviate-client/4.23.1/#files) · [PyPI · 4.24.0 · 2026-10-21](https://pypi.org/project/weaviate-client/4.24.0/#files)

## 在项目里做一次回归测试

保留一条在 4.23.1 下通过的 `backup` 调用，原样放到 4.24.0 里跑一遍。再按新签名给 `read` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`weaviate.rbac.models.Permissions.backup` 在 4.24.0 新增了 `read`，并给它留了默认值。我的第一条测试会沿用 4.23.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 4.24.0 调用 `backup` 时，省略 `read` 会取什么值？你准备拿哪一项结果和 4.23.1 对照？
