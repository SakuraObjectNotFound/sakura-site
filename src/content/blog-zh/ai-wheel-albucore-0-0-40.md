---
title: "albucore 0.0.40 · geometric.remap 增加显式参数 dst"
description: "对照 albucore 的 0.0.39 和 0.0.40 两份 Python 发行文件，geometric.remap 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/albucore/0.0.40/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.0.39 到 0.0.40 的变化

从 0.0.39 升到 0.0.40 时，先看 `albucore.geometric.remap` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `dst`

## 对照发行文件

对照对象是 `albucore-0.0.39-py3-none-any.whl` 与 `albucore-0.0.40-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "albucore-0.0.39-py3-none-any.whl" "albucore.geometric.remap"
python inspect_ai_wheel.py "albucore-0.0.40-py3-none-any.whl" "albucore.geometric.remap"
```

[PyPI · 0.0.39 · 2026-02-22](https://pypi.org/project/albucore/0.0.39/#files) · [PyPI · 0.0.40 · 2026-02-26](https://pypi.org/project/albucore/0.0.40/#files)

## 在项目里做一次回归测试

保留一条在 0.0.39 下通过的 `remap` 调用，原样放到 0.0.40 里跑一遍。再按新签名给 `dst` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `dst` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.0.40 调用 `remap` 时，省略 `dst` 会取什么值？你准备拿哪一项结果和 0.0.39 对照？
