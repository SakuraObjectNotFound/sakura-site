---
title: "pydantic-ai-slim 1.103.0 · ag_ui.run_ag_ui 增加显式参数 allowed_file_url_force_download"
description: "包装函数还背着旧台词吗？从 pydantic-ai-slim 1.102.0 升到 1.103.0，allowed_file_url_force_download 出现在 ag_ui.run_ag_ui 的显式形参里。"
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/pydantic-ai-slim/1.103.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.102.0 到 1.103.0 的变化

从 1.102.0 升到 1.103.0 时，先看 `pydantic_ai.ag_ui.run_ag_ui` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `allowed_file_url_force_download`

## 对照发行文件

对照对象是 `pydantic_ai_slim-1.102.0-py3-none-any.whl` 与 `pydantic_ai_slim-1.103.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.102.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
python inspect_ai_wheel.py "pydantic_ai_slim-1.103.0-py3-none-any.whl" "pydantic_ai.ag_ui.run_ag_ui"
```

[PyPI · 1.102.0 · 2026-05-23](https://pypi.org/project/pydantic-ai-slim/1.102.0/#files) · [PyPI · 1.103.0 · 2026-05-27](https://pypi.org/project/pydantic-ai-slim/1.103.0/#files)

## 在项目里做一次回归测试

保留一条在 1.102.0 下通过的 `run_ag_ui` 调用，原样放到 1.103.0 里跑一遍。再按新签名给 `allowed_file_url_force_download` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

`pydantic_ai.ag_ui.run_ag_ui` 在 1.103.0 新增了 `allowed_file_url_force_download`，并给它留了默认值。我的第一条测试会沿用 1.102.0 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

用 1.103.0 调用 `run_ag_ui` 时，省略 `allowed_file_url_force_download` 会取什么值？你准备拿哪一项结果和 1.102.0 对照？
