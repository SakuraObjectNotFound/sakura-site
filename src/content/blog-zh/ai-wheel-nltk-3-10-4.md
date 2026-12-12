---
title: "nltk 3.10.4 · toolbox.remove_blanks 增加显式参数 _depth"
description: "对照 nltk 的 3.10.3 和 3.10.4 两份 Python 发行文件，toolbox.remove_blanks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/nltk/3.10.4/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.10.3 到 3.10.4 的变化

从 3.10.3 升到 3.10.4 时，先看 `nltk.toolbox.remove_blanks` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `_depth`, `max_depth`

## 对照发行文件

对照对象是 `nltk-3.10.3-py3-none-any.whl` 与 `nltk-3.10.4-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.toolbox.remove_blanks"
python inspect_ai_wheel.py "nltk-3.10.4-py3-none-any.whl" "nltk.toolbox.remove_blanks"
```

[PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files) · [PyPI · 3.10.4 · 2026-10-21](https://pypi.org/project/nltk/3.10.4/#files)

## 在项目里做一次回归测试

保留一条在 3.10.3 下通过的 `remove_blanks` 调用，原样放到 3.10.4 里跑一遍。再按新签名给 `_depth` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`nltk.toolbox.remove_blanks` 在 3.10.4 新增了 `_depth`，并给它留了默认值。我的第一条测试会沿用 3.10.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `nltk.toolbox.remove_blanks` 的参数？从 3.10.3 升到 3.10.4 后，怎样用一次测试查明 `_depth` 是否仍由这一层决定？
