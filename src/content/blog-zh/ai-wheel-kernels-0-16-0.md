---
title: "kernels 0.16.0 · utils.install_kernel 增加显式参数 validate_dependencies"
description: "把两版签名叠在一起，这个名字就冒出来了。kernels 0.15.2 → 0.16.0，utils.install_kernel 新增显式参数 validate_dependencies。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/kernels/0.16.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.15.2 到 0.16.0 的变化

从 0.15.2 升到 0.16.0 时，先看 `kernels.utils.install_kernel` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `validate_dependencies`

## 对照发行文件

对照对象是 `kernels-0.15.2-py3-none-any.whl` 与 `kernels-0.16.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "kernels-0.15.2-py3-none-any.whl" "kernels.utils.install_kernel"
python inspect_ai_wheel.py "kernels-0.16.0-py3-none-any.whl" "kernels.utils.install_kernel"
```

[PyPI · 0.15.2 · 2026-06-03](https://pypi.org/project/kernels/0.15.2/#files) · [PyPI · 0.16.0 · 2026-06-26](https://pypi.org/project/kernels/0.16.0/#files)

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`kernels.utils.install_kernel` 在 0.16.0 新增了 `validate_dependencies`，并给它留了默认值。我的第一条测试会沿用 0.15.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 0.16.0 调用 `install_kernel` 时，省略 `validate_dependencies` 会取什么值？你准备拿哪一项结果和 0.15.2 对照？
