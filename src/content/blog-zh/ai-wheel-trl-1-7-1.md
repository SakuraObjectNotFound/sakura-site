---
title: "trl 1.7.1 · chat_template_utils.parse_response 增加显式参数 prefix"
description: "对照 trl 的 1.7.0 和 1.7.1 两份 Python 发行文件，chat_template_utils.parse_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-04", "source": "https://pypi.org/project/trl/1.7.1/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.7.0 到 1.7.1 的变化

从 1.7.0 升到 1.7.1 时，先看 `trl.chat_template_utils.parse_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `prefix`

## 对照发行文件

对照对象是 `trl-1.7.0-py3-none-any.whl` 与 `trl-1.7.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "trl-1.7.0-py3-none-any.whl" "trl.chat_template_utils.parse_response"
python inspect_ai_wheel.py "trl-1.7.1-py3-none-any.whl" "trl.chat_template_utils.parse_response"
```

[PyPI · 1.7.0 · 2026-06-25](https://pypi.org/project/trl/1.7.0/#files) · [PyPI · 1.7.1 · 2026-07-04](https://pypi.org/project/trl/1.7.1/#files)

## 在项目里做一次回归测试

保留一条在 1.7.0 下通过的 `parse_response` 调用，原样放到 1.7.1 里跑一遍。再按新签名给 `prefix` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`trl.chat_template_utils.parse_response` 在 1.7.1 新增了 `prefix`，并给它留了默认值。我的第一条测试会沿用 1.7.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.7.1 调用 `parse_response` 时，省略 `prefix` 会取什么值？你准备拿哪一项结果和 1.7.0 对照？
