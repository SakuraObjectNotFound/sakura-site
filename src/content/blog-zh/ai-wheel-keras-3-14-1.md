---
title: "keras 3.14.1 · legacy_h5_format.save_optimizer_weights_to_hdf5_group 增加显式参数 group"
description: "对照 keras 的 3.14.0 和 3.14.1 两份 Python 发行文件，legacy_h5_format.save_optimizer_weights_to_hdf5_group 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/keras/3.14.1/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.14.0 到 3.14.1 的变化

从 3.14.0 升到 3.14.1 时，先看 `keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `group`
- 旧版单有的形参 · `hdf5_group`
- 新增无默认值项 · `group`
- 旧版单有的无默认值项 · `hdf5_group`

## 对照发行文件

对照对象是 `keras-3.14.0-py3-none-any.whl` 与 `keras-3.14.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "keras-3.14.0-py3-none-any.whl" "keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group"
python inspect_ai_wheel.py "keras-3.14.1-py3-none-any.whl" "keras.src.legacy.saving.legacy_h5_format.save_optimizer_weights_to_hdf5_group"
```

[PyPI · 3.14.0 · 2026-04-03](https://pypi.org/project/keras/3.14.0/#files) · [PyPI · 3.14.1 · 2026-05-07](https://pypi.org/project/keras/3.14.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.14.0 上跑通过的 `save_optimizer_weights_to_hdf5_group` 调用。把原参数按 3.14.1 的签名绑定一次，查清 `group` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会在记录里单列 `group` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `group`？如果拿不到这个值，调用 `save_optimizer_weights_to_hdf5_group` 的流程应该在哪一步停下来？
