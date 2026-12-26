---
title: "切换 AI 适配器后，为什么还在沿用上一个版本的答案？"
description: "让同一条消息按 A、B、A 和 B、A、B 两个顺序走一遍，定位跨版本复用的缓存。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Python","Adapters","Caching"]
featured: false
draft: false
---

同一条包裹消息，在旧规则下应该暂存，在新规则下应该发出。两个版本单独启动都能通过测试。放到同一台服务里，谁先回答，后面就一直沿用谁的意见。

[Granite Switch 4.1.2](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2) 和 [4.1.1](https://huggingface.co/blog/ibm-granite/granite-switch-4-1-1) 的资料介绍了用适配器更新专门能力的做法。下面把模型简化成一条确定规则，只测试我们自己的结果缓存。这里的故障是为教学注入的。

## 先规定两条正确轨迹

把缓存当作存放旧答案的一张表，查表用的名字就是键。A 收到 `parcel 17` 应答 hold（暂存），B 收到同一句应答 send（发出）。若表里只按包裹消息登记，A 留下的答案，B 查表时也会找到。把版本也写进键，A 和 B 才能各存一行。

不用下载模型，下面用两条固定规则模拟。按 ABA 切换应得到 hold、send、hold，按 BAB 则是 send、hold、send。每组三次调用共用一张表，换组清空。

保存为 `switch_back.py`，执行 `python switch_back.py`。

```python
def session(shared):
    cache = {}
    def decide(version, message):
        key = message if shared else (version, message)
        if key not in cache:
            cache[key] = "hold" if version == "A" else "send"
        return cache[key]
    return decide

for shared in (True, False):
    for route in ("ABA", "BAB"):
        call = session(shared)
        print(shared, route, [call(v, "parcel 17") for v in route])
```

第一列的 `True` 说的是两个版本共用缓存键。检查结果要看后面的三个动作。ABA 连续返回三个 hold，BAB 连续返回三个 send。后两行把版本加入键，两条轨迹都恢复正常。换顺序很关键。只跑 ABA，看到 B 返回 hold，仍有可能怀疑 B 本身写错了。让 B 先跑并得到 send，就能排除“B 总是返回 hold”这个猜想。至于是哪一层复用了结果，还得看命中日志。

## 在服务里复查这个现象

记录请求采用的适配器修订号、缓存命中与否、生成结果时使用的修订号。先关闭结果缓存跑出基线，然后按两条轨迹复测。清空缓存会暂时消掉症状，保留一次故障现场更有利于定位。

真实缓存还要考虑基础模型、提示模板、工具版本和数据可见范围。若同一个版本名可以被覆盖，选用不可变的发布编号。这个练习只涉及应用层的最终答案缓存，推理框架内部还可能有其他缓存。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `switch_back.py`

## 读后有感

听见 B 说 hold，我差点就去改 B 的规则了。清空缓存，让它头一个开口，倒是句干脆的 send。这包裹也够冤的，今天发不发，竟要看早上谁先到岗。

## 思考

菜单上仍写着 A，背后的提示词却换了。你会给保存的旧答案加上什么标记，方便决定能不能再用？
