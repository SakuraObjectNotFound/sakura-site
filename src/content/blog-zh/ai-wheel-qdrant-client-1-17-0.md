---
title: "qdrant-client 1.17.0 · rest_uploader.upload_batch 增加显式参数 update_mode"
description: "参数表有了新面孔，看看封装层能不能把它递进去。从 qdrant-client 1.16.2 升到 1.17.0，update_mode 出现在 rest_uploader.upload_batch 的显式形参里。"
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/qdrant-client/1.17.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.16.2 到 1.17.0 的变化

从 1.16.2 升到 1.17.0 时，先看 `qdrant_client.uploader.rest_uploader.upload_batch` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `update_mode`

## 对照发行文件

对照对象是 `qdrant_client-1.16.2-py3-none-any.whl` 与 `qdrant_client-1.17.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "qdrant_client-1.16.2-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
python inspect_ai_wheel.py "qdrant_client-1.17.0-py3-none-any.whl" "qdrant_client.uploader.rest_uploader.upload_batch"
```

[PyPI · 1.16.2 · 2025-12-12](https://pypi.org/project/qdrant-client/1.16.2/#files) · [PyPI · 1.17.0 · 2026-02-19](https://pypi.org/project/qdrant-client/1.17.0/#files)

## 在项目里做一次回归测试

保留一条在 1.16.2 下通过的 `upload_batch` 调用，原样放到 1.17.0 里跑一遍。再按新签名给 `update_mode` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`qdrant_client.uploader.rest_uploader.upload_batch` 在 1.17.0 新增了 `update_mode`，并给它留了默认值。我的第一条测试会沿用 1.16.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.17.0 调用 `upload_batch` 时，省略 `update_mode` 会取什么值？你准备拿哪一项结果和 1.16.2 对照？
