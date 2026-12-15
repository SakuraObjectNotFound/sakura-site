---
title: "nltk 3.10.3 · internals.java 增加显式参数 trusted_raw_options"
description: "复制新版示例之前，先问问旧包认不认这个名字。nltk 3.10.2 → 3.10.3，internals.java 新增显式参数 trusted_raw_options。"
pubDate: 2026-08-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-12", "source": "https://pypi.org/project/nltk/3.10.3/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.10.2 到 3.10.3 的变化

从 3.10.2 升到 3.10.3 时，先看 `nltk.internals.java` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `trusted_raw_options`

## 对照发行文件

对照对象是 `nltk-3.10.2-py3-none-any.whl` 与 `nltk-3.10.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "nltk-3.10.2-py3-none-any.whl" "nltk.internals.java"
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.internals.java"
```

[PyPI · 3.10.2 · 2026-08-05](https://pypi.org/project/nltk/3.10.2/#files) · [PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files)

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`nltk.internals.java` 在 3.10.3 新增了 `trusted_raw_options`，并给它留了默认值。我的第一条测试会沿用 3.10.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 3.10.3 调用 `java` 时，省略 `trusted_raw_options` 会取什么值？你准备拿哪一项结果和 3.10.2 对照？
