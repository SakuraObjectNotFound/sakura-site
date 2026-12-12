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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.15-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
python inspect_ai_wheel.py "pymilvus-2.6.16-py3-none-any.whl" "pymilvus.bulk_writer.volume_file_manager.VolumeFileManager.upload_file_to_volume"
```

[PyPI · 2.6.15 · 2026-06-01](https://pypi.org/project/pymilvus/2.6.15/#files) · [PyPI · 2.6.16 · 2026-06-25](https://pypi.org/project/pymilvus/2.6.16/#files)

## 在项目里做一次回归测试

保留一条在 2.6.15 下通过的 `upload_file_to_volume` 调用，原样放到 2.6.16 里跑一遍。再按新签名给 `upload_concurrency` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `upload_concurrency` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.6.16 调用 `upload_file_to_volume` 时，省略 `upload_concurrency` 会取什么值？你准备拿哪一项结果和 2.6.15 对照？
