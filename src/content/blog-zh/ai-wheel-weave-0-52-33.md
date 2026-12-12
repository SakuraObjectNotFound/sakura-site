---
title: "weave 0.52.33 · api.publish 增加显式参数 tags"
description: "对照 weave 的 0.52.31 和 0.52.33 两份 Python 发行文件，api.publish 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/weave/0.52.33/#files", "publisher": "weave · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.52.31 到 0.52.33 的变化

从 0.52.31 升到 0.52.33 时，先看 `weave.trace.api.publish` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `tags`, `aliases`

## 对照发行文件

对照对象是 `weave-0.52.31-py3-none-any.whl` 与 `weave-0.52.33-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "weave-0.52.31-py3-none-any.whl" "weave.trace.api.publish"
python inspect_ai_wheel.py "weave-0.52.33-py3-none-any.whl" "weave.trace.api.publish"
```

[PyPI · 0.52.31 · 2026-03-10](https://pypi.org/project/weave/0.52.31/#files) · [PyPI · 0.52.33 · 2026-03-12](https://pypi.org/project/weave/0.52.33/#files)

## 在项目里做一次回归测试

保留一条在 0.52.31 下通过的 `publish` 调用，原样放到 0.52.33 里跑一遍。再按新签名给 `tags` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `tags` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 0.52.33 调用 `publish` 时，省略 `tags` 会取什么值？你准备拿哪一项结果和 0.52.31 对照？
