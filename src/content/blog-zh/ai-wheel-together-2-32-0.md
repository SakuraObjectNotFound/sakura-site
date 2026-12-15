---
title: "together 2.32.0 · files.check_file 增加显式参数 progress_callback"
description: "files.check_file 在 together 2.32.0 明列了 progress_callback，2.31.0 的签名没列这一项。两份 wheel 摊在桌上，多出来的座位留给了谁？"
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/together/2.32.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.31.0 到 2.32.0 的变化

从 2.31.0 升到 2.32.0 时，先看 `together.lib.utils.files.check_file` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `progress_callback`

## 对照发行文件

对照对象是 `together-2.31.0-py3-none-any.whl` 与 `together-2.32.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "together-2.31.0-py3-none-any.whl" "together.lib.utils.files.check_file"
python inspect_ai_wheel.py "together-2.32.0-py3-none-any.whl" "together.lib.utils.files.check_file"
```

[PyPI · 2.31.0 · 2026-08-12](https://pypi.org/project/together/2.31.0/#files) · [PyPI · 2.32.0 · 2026-08-26](https://pypi.org/project/together/2.32.0/#files)

## 在项目里做一次回归测试

保留一条在 2.31.0 下通过的 `check_file` 调用，原样放到 2.32.0 里跑一遍。再按新签名给 `progress_callback` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

`together.lib.utils.files.check_file` 在 2.32.0 新增了 `progress_callback`，并给它留了默认值。我的第一条测试会沿用 2.31.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 2.32.0 调用 `check_file` 时，省略 `progress_callback` 会取什么值？你准备拿哪一项结果和 2.31.0 对照？
