---
title: "让三个智能体分别改三个仓库，谁先上线？"
description: "把接口字段改名拆成四次部署。检查每一步还有哪些客户端读不到所需字段，并演练一次回退。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"roles"}
tags: ["岗位能力对标","Engineering","Agents","API design"]
featured: false
draft: false
---

面试题只有一个字段。订单服务准备把 `id` 改成 `code`。网页和每晚运行的批处理各有一个仓库。三位助手已经分别交了代码，三个仓库的单元测试都是绿色。你负责签字上线。

[iFood 的工程实践](https://openai.com/business/customer-stories/ifood)描述了把多仓库任务交给远程智能体的过程。[Google 的协作工具介绍](https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/)也把跨仓库的计划、执行和测试列在一起。把规模缩到三个仓库，先看看候选人怎样安排中间状态。

## 第一问，绿色测试漏掉了谁

假设接口只返回旧字段，两个客户端也都读取旧字段。现在网页先上线，改读 code。接口还没动，网页马上读不到值。反过来先删掉接口的 id，则两个旧客户端同时受影响。

在纸上列三栏。`api` 写服务能给的字段，`web` 和 `batch` 各写自己非要不可的字段。程序用集合存这三份清单。这里的 `<=` 是问“左边要的，右边全有吗”。比如网页要 `code`，服务只给 `id`，检查就会把网页的名字列出来。约定客户端能接受多余字段，两个名字表达同一个值。

保存为 `repo_wave.py`，执行 `python repo_wave.py`。

```python
before = {"api": {"id"}, "web": {"id"}, "batch": {"id"}}
after = {"api": {"code"}, "web": {"code"}, "batch": {"code"}}

def check(state):
    return sorted(name for name in ("batch", "web")
                  if not state[name] <= state["api"])

for bridge in (False, True):
    state = before.copy()
    if bridge:
        state["api"] = {"id", "code"}
    for name in ("web", "batch", "api"):
        state[name] = after[name]
        print(bridge, name, check(state))
```

先看 `False api []`。开头的 `False` 表示没用过渡方案，末尾的空列表才说明此刻没有客户端缺字段。往上翻两行，网页上线后只有 web 缺字段，批处理上线后 batch 和 web 都缺字段，直到接口上线，名单才清空。最后全绿，途中已有两次不兼容。第二轮先让服务同时提供两个名字，再切换网页和批处理，最后收回旧字段。每次检查都应得到空名单。

## 第二问，给发布单加四行

| 顺序 | 变更 | 放行前要看什么 |
| --- | --- | --- |
| 1 | 服务同时返回 id 和 code | 抽查同一订单的两个值相等，旧客户端接受额外字段 |
| 2 | 网页开始读 code | 新旧前端各打开一笔订单 |
| 3 | 批处理改读 code | 等待一次完整的定时执行并核对输出 |
| 4 | 服务撤下 id | 旧客户端和重放任务都已退出回退窗口 |

模拟回退时，在程序末尾另起两行，顶格写 `state["web"] = before["web"]` 和 `print(check(state))`。再跑一遍，最后多出一行 `['web']`。要恢复旧网页，先把服务切回双字段版本。

## 第三问，谁能宣布完成

可以让三个助手各自提交变更和测试证据。签字人还需要一份跨仓库的版本清单，写明当前线上版本、下一步依赖、验证人和停止条件。若夜间任务还没跑过，就把第三步标成等待验证。集合模型只检查字段存在性，值的类型、含义和空值规则还需要真实响应样本。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `repo_wave.py`

## 读后有感

旧字段 `id` 白天闲得很，差点就给它办了退休。慢着，夜里读订单的那位同事还没来上班。等批处理跑完，查一查它到底读了 `id` 还是 `code`，这张退休表明早再签。

## 思考

昨夜批处理读的确实是 `code`。今早却收到通知，今晚要拿上个月的程序重跑一批订单，那一版只认 `id`。接口当前两个字段都在，发布单上“撤下 `id`”这一行，放行条件怎么写？
