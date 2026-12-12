---
title: "pymilvus 2.6.16 · VolumeFileManager.upload_file_to_volume 增加显式参数 upload_concurrency"
description: "对照 pymilvus 的 2.6.15 和 2.6.16 两份 Python 发行文件，VolumeFileManager.upload_file_to_volume 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/pymilvus/2.6.16/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.15 到 2.6.16 的变化

从 2.6.15 升到 2.6.16 时，先看 `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `upload_concurrency`, `max_retries`, `retry_interval`, `progress_callback`, `part_size`

## 对照发行文件

对照对象是 `pymilvus-2.6.15-py3-none-any.whl` 与 `pymilvus-2.6.16-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.15-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
python inspect_ai_wheel.py "pymilvus-2.6.16-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
```

[PyPI · 2.6.15 · 2026-06-01](https://pypi.org/project/pymilvus/2.6.15/#files) · [PyPI · 2.6.16 · 2026-06-25](https://pypi.org/project/pymilvus/2.6.16/#files)

## 在项目里做一次回归测试

保留一条在 2.6.15 下通过的 `upload_file_to_volume` 调用，原样放到 2.6.16 里跑一遍。再按新签名给 `upload_concurrency` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` 在 2.6.16 新增了 `upload_concurrency`，并给它留了默认值。我的第一条测试会沿用 2.6.15 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume` 的参数？从 2.6.15 升到 2.6.16 后，怎样用一次测试查明 `upload_concurrency` 是否仍由这一层决定？
