---
title: "datasets 4.8.5 · table.embed_array_storage 增加显式参数 local_files"
description: "对照 datasets 的 4.8.4 和 4.8.5 两份 Python 发行文件，table.embed_array_storage 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/datasets/4.8.5/#files", "publisher": "datasets · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 4.8.4 到 4.8.5 的变化

从 4.8.4 升到 4.8.5 时，先看 `datasets.table.embed_array_storage` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `local_files`, `remote_files`

## 对照发行文件

对照对象是 `datasets-4.8.4-py3-none-any.whl` 与 `datasets-4.8.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "datasets-4.8.4-py3-none-any.whl" "datasets.table.embed_array_storage"
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.table.embed_array_storage"
```

[PyPI · 4.8.4 · 2026-03-23](https://pypi.org/project/datasets/4.8.4/#files) · [PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files)

## 在项目里做一次回归测试

保留一条在 4.8.4 下通过的 `embed_array_storage` 调用，原样放到 4.8.5 里跑一遍。再按新签名给 `local_files` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `local_files` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 4.8.5 调用 `embed_array_storage` 时，省略 `local_files` 会取什么值？你准备拿哪一项结果和 4.8.4 对照？
