---
title: "weave 0.52.33 · api.publish 增加显式参数 tags"
description: "对照 weave 的 0.52.31 和 0.52.33 两份 Python 发行文件，api.publish 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/weave/0.52.33/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.52.31 到 0.52.33 的变化

从 0.52.31 升到 0.52.33 时，先看 `weave.trace.api.publish` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tags`, `aliases`

## 对照发行文件

对照对象是 `weave-0.52.31-py3-none-any.whl` 与 `weave-0.52.33-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "weave-0.52.31-py3-none-any.whl" "weave.trace.api.publish"
python inspect_ai_wheel.py "weave-0.52.33-py3-none-any.whl" "weave.trace.api.publish"
```

[PyPI · 0.52.31 · 2026-03-10](https://pypi.org/project/weave/0.52.31/#files) · [PyPI · 0.52.33 · 2026-03-12](https://pypi.org/project/weave/0.52.33/#files)

## 在项目里做一次回归测试

保留一条在 0.52.31 下通过的 `publish` 调用，原样放到 0.52.33 里跑一遍。再按新签名给 `tags` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`weave.trace.api.publish` 在 0.52.33 新增了 `tags`，并给它留了默认值。我的第一条测试会沿用 0.52.31 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `weave.trace.api.publish` 的参数？从 0.52.31 升到 0.52.33 后，怎样用一次测试查明 `tags` 是否仍由这一层决定？
