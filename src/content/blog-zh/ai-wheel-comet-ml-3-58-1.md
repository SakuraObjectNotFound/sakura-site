---
title: "comet-ml 3.58.1 · console.get_std_logger 增加显式参数 strip_inplace_updates"
description: "给旧调用做体检，先摸清新版的形参。从 comet-ml 3.58.0 升到 3.58.1，strip_inplace_updates 出现在 console.get_std_logger 的显式形参里。"
pubDate: 2026-06-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-08", "source": "https://pypi.org/project/comet-ml/3.58.1/#files", "publisher": "comet-ml · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.58.0 到 3.58.1 的变化

从 3.58.0 升到 3.58.1 时，先看 `comet_ml.console.get_std_logger` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `strip_inplace_updates`, `inplace_update_min_interval`

## 对照发行文件

对照对象是 `comet_ml-3.58.0-py3-none-any.whl` 与 `comet_ml-3.58.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "comet_ml-3.58.0-py3-none-any.whl" "comet_ml.console.get_std_logger"
python inspect_ai_wheel.py "comet_ml-3.58.1-py3-none-any.whl" "comet_ml.console.get_std_logger"
```

[PyPI · 3.58.0 · 2026-05-22](https://pypi.org/project/comet-ml/3.58.0/#files) · [PyPI · 3.58.1 · 2026-06-08](https://pypi.org/project/comet-ml/3.58.1/#files)

## 在项目里做一次回归测试

保留一条在 3.58.0 下通过的 `get_std_logger` 调用，原样放到 3.58.1 里跑一遍。再按新签名给 `strip_inplace_updates` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`comet_ml.console.get_std_logger` 在 3.58.1 新增了 `strip_inplace_updates`，并给它留了默认值。我的第一条测试会沿用 3.58.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `comet_ml.console.get_std_logger` 的参数？从 3.58.0 升到 3.58.1 后，怎样用一次测试查明 `strip_inplace_updates` 是否仍由这一层决定？
