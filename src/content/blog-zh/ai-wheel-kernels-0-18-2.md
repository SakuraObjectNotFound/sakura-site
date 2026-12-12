---
title: "kernels 0.18.2 · layer.kernelize_layer 增加显式参数 device_index"
description: "对照 kernels 的 0.17.3 和 0.18.2 两份 Python 发行文件，layer.kernelize_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/kernels/0.18.2/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.17.3 到 0.18.2 的变化

从 0.17.3 升到 0.18.2 时，先看 `kernels.layer.layer.kernelize_layer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `device_index`

## 对照发行文件

对照对象是 `kernels-0.17.3-cp314-cp314t-win32.whl` 与 `kernels-0.18.2-cp314-cp314t-win32.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "kernels-0.17.3-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
python inspect_ai_wheel.py "kernels-0.18.2-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
```

[PyPI · 0.17.3 · 2026-11-03](https://pypi.org/project/kernels/0.17.3/#files) · [PyPI · 0.18.2 · 2026-11-09](https://pypi.org/project/kernels/0.18.2/#files)

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在记录里单列 `device_index` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.18.2 调用 `kernelize_layer` 时，省略 `device_index` 会取什么值？你准备拿哪一项结果和 0.17.3 对照？
