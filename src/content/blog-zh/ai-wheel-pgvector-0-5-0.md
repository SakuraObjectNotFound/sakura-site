---
title: "pgvector 0.5.0 · SparseVectorField.formfield 增加显式参数 form_class"
description: "对照 pgvector 的 0.4.2 和 0.5.0 两份 Python 发行文件，SparseVectorField.formfield 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-06", "source": "https://pypi.org/project/pgvector/0.5.0/#files", "publisher": "pgvector · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.2 到 0.5.0 的变化

从 0.4.2 升到 0.5.0 时，先看 `pgvector.django.sparsevec.SparseVectorField.formfield` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `form_class`, `choices_form_class`

## 对照发行文件

对照对象是 `pgvector-0.4.2-py3-none-any.whl` 与 `pgvector-0.5.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pgvector-0.4.2-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
python inspect_ai_wheel.py "pgvector-0.5.0-py3-none-any.whl" "pgvector.django.sparsevec.SparseVectorField.formfield"
```

[PyPI · 0.4.2 · 2025-12-05](https://pypi.org/project/pgvector/0.4.2/#files) · [PyPI · 0.5.0 · 2026-07-06](https://pypi.org/project/pgvector/0.5.0/#files)

## 在项目里做一次回归测试

保留一条在 0.4.2 下通过的 `formfield` 调用，原样放到 0.5.0 里跑一遍。再按新签名给 `form_class` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`pgvector.django.sparsevec.SparseVectorField.formfield` 在 0.5.0 新增了 `form_class`，并给它留了默认值。我的第一条测试会沿用 0.4.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pgvector.django.sparsevec.SparseVectorField.formfield` 的参数？从 0.4.2 升到 0.5.0 后，怎样用一次测试查明 `form_class` 是否仍由这一层决定？
