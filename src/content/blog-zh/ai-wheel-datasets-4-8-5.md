---
title: "datasets 4.8.5 · table.embed_array_storage 增加显式参数 local_files"
description: "从 datasets 4.8.4 升到 4.8.5，local_files 出现在 table.embed_array_storage 的显式形参里。两份 wheel 摊在桌上，多出来的座位留给了谁？"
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

```shell
python inspect_ai_wheel.py "datasets-4.8.4-py3-none-any.whl" "datasets.table.embed_array_storage"
python inspect_ai_wheel.py "datasets-4.8.5-py3-none-any.whl" "datasets.table.embed_array_storage"
```

[PyPI · 4.8.4 · 2026-03-23](https://pypi.org/project/datasets/4.8.4/#files) · [PyPI · 4.8.5 · 2026-04-27](https://pypi.org/project/datasets/4.8.5/#files)

## 在项目里做一次回归测试

保留一条在 4.8.4 下通过的 `embed_array_storage` 调用，原样放到 4.8.5 里跑一遍。再按新签名给 `local_files` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`datasets.table.embed_array_storage` 在 4.8.5 新增了 `local_files`，并给它留了默认值。我的第一条测试会沿用 4.8.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `datasets.table.embed_array_storage` 的参数？从 4.8.4 升到 4.8.5 后，怎样用一次测试查明 `local_files` 是否仍由这一层决定？
