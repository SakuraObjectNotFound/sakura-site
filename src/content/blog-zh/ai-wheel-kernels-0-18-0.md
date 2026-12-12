---
title: "kernels 0.18.0 · load.get_kernel_with_resolver 增加显式参数 kernel_validator"
description: "对照 kernels 的 0.17.2 和 0.18.0 两份 Python 发行文件，load.get_kernel_with_resolver 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/kernels/0.18.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.17.2 到 0.18.0 的变化

从 0.17.2 升到 0.18.0 时，先看 `kernels.load.get_kernel_with_resolver` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `kernel_validator`
- 新增无默认值项 · `kernel_validator`

## 对照发行文件

对照对象是 `kernels-0.17.2-cp314-cp314t-win32.whl` 与 `kernels-0.18.0-cp314-cp314t-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "kernels-0.17.2-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
python inspect_ai_wheel.py "kernels-0.18.0-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
```

[PyPI · 0.17.2 · 2026-10-02](https://pypi.org/project/kernels/0.17.2/#files) · [PyPI · 0.18.0 · 2026-10-28](https://pypi.org/project/kernels/0.18.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.17.2 上跑通过的 `get_kernel_with_resolver` 调用。把原参数按 0.18.0 的签名绑定一次，查清 `kernel_validator` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会在 `kernels.load.get_kernel_with_resolver` 的测试里保留一次省略 `kernel_validator` 的调用。0.17.2 的签名没有要求提供它，0.18.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `kernel_validator`？如果拿不到这个值，调用 `get_kernel_with_resolver` 的流程应该在哪一步停下来？
