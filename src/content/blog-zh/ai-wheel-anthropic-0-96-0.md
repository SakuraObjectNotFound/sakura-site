---
title: "anthropic 0.96.0 · Messages.parse 增加显式参数 user_profile_id"
description: "代码评审里的一道眼力题，哪一项刚有了名牌？Messages.parse 在 anthropic 0.96.0 明列了 user_profile_id，0.95.0 的签名没列这一项。"
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/anthropic/0.96.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.95.0 到 0.96.0 的变化

从 0.95.0 升到 0.96.0 时，先看 `anthropic.resources.beta.messages.messages.Messages.parse` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `user_profile_id`

## 对照发行文件

对照对象是 `anthropic-0.95.0-py3-none-any.whl` 与 `anthropic-0.96.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "anthropic-0.95.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
python inspect_ai_wheel.py "anthropic-0.96.0-py3-none-any.whl" "anthropic.resources.beta.messages.messages.Messages.parse"
```

[PyPI · 0.95.0 · 2026-04-14](https://pypi.org/project/anthropic/0.95.0/#files) · [PyPI · 0.96.0 · 2026-04-16](https://pypi.org/project/anthropic/0.96.0/#files)

## 在项目里做一次回归测试

保留一条在 0.95.0 下通过的 `parse` 调用，原样放到 0.96.0 里跑一遍。再按新签名给 `user_profile_id` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`anthropic.resources.beta.messages.messages.Messages.parse` 在 0.96.0 新增了 `user_profile_id`，并给它留了默认值。我的第一条测试会沿用 0.95.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.96.0 调用 `parse` 时，省略 `user_profile_id` 会取什么值？你准备拿哪一项结果和 0.95.0 对照？
