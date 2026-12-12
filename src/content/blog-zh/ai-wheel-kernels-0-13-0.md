---
title: "kernels 0.13.0 · utils.load_kernel 增加显式参数 backend"
description: "对照 kernels 的 0.12.3 和 0.13.0 两份 Python 发行文件，utils.load_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-10", "source": "https://pypi.org/project/kernels/0.13.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.12.3 到 0.13.0 的变化

从 0.12.3 升到 0.13.0 时，先看 `kernels.utils.load_kernel` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `backend`

## 对照发行文件

对照对象是 `kernels-0.12.3-py3-none-any.whl` 与 `kernels-0.13.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "kernels-0.12.3-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.13.0-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.12.3 · 2026-03-20](https://pypi.org/project/kernels/0.12.3/#files) · [PyPI · 0.13.0 · 2026-04-10](https://pypi.org/project/kernels/0.13.0/#files)

## 在项目里做一次回归测试

保留一条在 0.12.3 下通过的 `load_kernel` 调用，原样放到 0.13.0 里跑一遍。再按新签名给 `backend` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`kernels.utils.load_kernel` 在 0.13.0 新增了 `backend`，并给它留了默认值。我的第一条测试会沿用 0.12.3 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.13.0 调用 `load_kernel` 时，省略 `backend` 会取什么值？你准备拿哪一项结果和 0.12.3 对照？
