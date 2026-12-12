---
title: "speechbrain 1.1.1 · dataio.load_data_csv 增加显式参数 col_types"
description: "对照 speechbrain 的 1.1.0 和 1.1.1 两份 Python 发行文件，dataio.load_data_csv 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/speechbrain/1.1.1/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.0 到 1.1.1 的变化

从 1.1.0 升到 1.1.1 时，先看 `speechbrain.dataio.dataio.load_data_csv` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `col_types`

## 对照发行文件

对照对象是 `speechbrain-1.1.0-py3-none-any.whl` 与 `speechbrain-1.1.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
python inspect_ai_wheel.py "speechbrain-1.1.1-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
```

[PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files) · [PyPI · 1.1.1 · 2026-08-27](https://pypi.org/project/speechbrain/1.1.1/#files)

## 在项目里做一次回归测试

保留一条在 1.1.0 下通过的 `load_data_csv` 调用，原样放到 1.1.1 里跑一遍。再按新签名给 `col_types` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `col_types` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.1.1 调用 `load_data_csv` 时，省略 `col_types` 会取什么值？你准备拿哪一项结果和 1.1.0 对照？
