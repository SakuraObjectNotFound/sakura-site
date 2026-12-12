---
title: "mistralai 2.3.0 · security.get_security 增加显式参数 allowed_fields"
description: "对照 mistralai 的 2.2.0 和 2.3.0 两份 Python 发行文件，security.get_security 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/mistralai/2.3.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.2.0 到 2.3.0 的变化

从 2.2.0 升到 2.3.0 时，先看 `mistralai.client.utils.security.get_security` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allowed_fields`

## 对照发行文件

对照对象是 `mistralai-2.2.0-py3-none-any.whl` 与 `mistralai-2.3.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mistralai-2.2.0-py3-none-any.whl" "mistralai.client.utils.security.get_security"
python inspect_ai_wheel.py "mistralai-2.3.0-py3-none-any.whl" "mistralai.client.utils.security.get_security"
```

[PyPI · 2.2.0 · 2026-03-31](https://pypi.org/project/mistralai/2.2.0/#files) · [PyPI · 2.3.0 · 2026-04-03](https://pypi.org/project/mistralai/2.3.0/#files)

## 在项目里做一次回归测试

保留一条在 2.2.0 下通过的 `get_security` 调用，原样放到 2.3.0 里跑一遍。再按新签名给 `allowed_fields` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`mistralai.client.utils.security.get_security` 在 2.3.0 新增了 `allowed_fields`，并给它留了默认值。我的第一条测试会沿用 2.2.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.3.0 调用 `get_security` 时，省略 `allowed_fields` 会取什么值？你准备拿哪一项结果和 2.2.0 对照？
