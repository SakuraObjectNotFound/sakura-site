---
title: "kernels 0.17.0 · layer.use_kernel_forward_from_hub 增加显式参数 condition"
description: "对照 kernels 的 0.16.1 和 0.17.0 两份 Python 发行文件，layer.use_kernel_forward_from_hub 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-09-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-14", "source": "https://pypi.org/project/kernels/0.17.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.16.1 到 0.17.0 的变化

从 0.16.1 升到 0.17.0 时，先看 `kernels.layer.layer.use_kernel_forward_from_hub` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `condition`

## 对照发行文件

对照对象是 `kernels-0.16.1-py3-none-any.whl` 与 `kernels-0.17.0-cp314-cp314t-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "kernels-0.16.1-py3-none-any.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
python inspect_ai_wheel.py "kernels-0.17.0-cp314-cp314t-win32.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
```

[PyPI · 0.16.1 · 2026-08-24](https://pypi.org/project/kernels/0.16.1/#files) · [PyPI · 0.17.0 · 2026-09-14](https://pypi.org/project/kernels/0.17.0/#files)

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

`kernels.layer.layer.use_kernel_forward_from_hub` 在 0.17.0 新增了 `condition`，并给它留了默认值。我的第一条测试会沿用 0.16.1 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.17.0 调用 `use_kernel_forward_from_hub` 时，省略 `condition` 会取什么值？你准备拿哪一项结果和 0.16.1 对照？
