---
title: "续借按钮不见了，先看 MCP 工具清单的第二页"
description: "用图书馆助手的三份模拟回包，读懂 LangChain4j 的一次更新。翻页超时和最后一页为空，留给读者的操作应该不同。"
pubDate: "2026-12-29"
firstPublished: "2026-12-29"
tags: ["AI 资讯","LangChain4j","MCP","AI Tooling","分页","1.25.1"]
featured: false
draft: false
exercise: "renewal"
ai: {"kind":"news","eventDate":"2026-12-28","source":"https://github.com/langchain4j/langchain4j/releases/tag/1.25.1","publisher":"LangChain4j"}
---

假设你给图书馆做了个借阅助手。改版第二天，有位读者来问，昨天还能续借，今天怎么只剩“找书”和“我的借阅”了？

你打开程序的记录。读者连书名都没来得及说，助手已经等到超时了。

```text
tools/list                 → find_book, my_loans
nextCursor                 → x8
tools/list  cursor=x8      → timeout
```

这是给练习编的三行记录。这里有两份清单，很容易看岔。读者想看的是自己借了哪几本书。助手眼下打听的是，它可以用哪些工具替读者办事。第二份清单还没翻完。

## 先别把续借按钮删了

[MCP 的工具规范](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)把这个查询叫作 `tools/list`。工具多了，服务端可以分几次告诉助手。第一批给了两个名字，还捎来一个 `nextCursor`。把它原样放进下一次请求的 `cursor` 里，就能接着往下问。

练习里的 `x8` 是我随手写的。别把它猜成第八页，也别自己拼个 `x9`。按[分页约定](https://modelcontextprotocol.io/specification/2025-11-25/server/utilities/pagination)，一份成功返回的结果里没有 `nextCursor`，这一趟才算翻到底。超时的时候，连这份结果都没拿到。

让第一批工具原封不动，只换第二次请求的结果。

| 第二次的结果 | 这时能告诉读者什么 |
| --- | --- |
| 等到超时 | 工具清单没取全，请重试 |
| 成功，工具为空，没有后续游标 | 这次拿到的完整清单里没有续借工具 |
| 成功，列有 `renew_loan`，没有后续游标 | 找到了续借工具，还得查这本书能不能续 |

<div id="article-exercise"></div>

头两回，手里的工具名一模一样。给程序写一个“没找到”的返回值够用吗？

## 把第二页换三遍

下面这段 Python 3 可以直接运行，不用接图书馆。字典里的键代表请求带的游标，第一次请求还没有游标，借用 `None` 做键。第二页的值如果是 `None`，表示这次请求超时了。

```python
def find_renewal(pages):
    cursor = None
    names = set()
    while True:
        page = pages[cursor]
        if page is None:
            return "incomplete"
        names.update(tool["name"] for tool in page["tools"])
        if "nextCursor" not in page:
            return "listed" if "renew_loan" in names else "not listed"
        cursor = page["nextCursor"]


first = {"tools": [{"name": "find_book"}, {"name": "my_loans"}],
         "nextCursor": "x8"}
for last in (None, {"tools": []}, {"tools": [{"name": "renew_loan"}]}):
    print(find_renewal({None: first, "x8": last}))
```

三行输出依次是 `incomplete`、`not listed` 和 `listed`。试着把第一个返回值也改成 `"not listed"`，再跑一次。客服现在接到前两位读者的截图，已经分不出该请谁重试了。

这段代码只走写好的两页。它没有发网络请求，也没有处理游标重复等情况，不宜直接拿去连接服务。

## 第二页恢复了，谁去取？

翻一次工具清单要花时间。程序常把查到的结果存一份，下次直接用，这就叫缓存。倘若把没读完的两项当成完整结果放进去，服务恢复了，下一位读者打开页面，助手可能压根儿没再去问。

2026 年 12 月 28 日，LangChain4j 发布了 [1.25.1](https://github.com/langchain4j/langchain4j/releases/tag/1.25.1)、[1.19.9](https://github.com/langchain4j/langchain4j/releases/tag/1.19.9) 和 [1.11.16](https://github.com/langchain4j/langchain4j/releases/tag/1.11.16)。三份说明都提到给 MCP 分页查询加上页数、大小和时间限制。1.11.16 的说明还单列了一项，获取工具清单失败后，不缓存这次的工具列表。

给借阅助手写验收用例，我会让第二页头一次超时，第二次恢复。读者按下“重试”，就该在日志里找到一轮新查询，确认它取回了第二页。至于按钮，可以先留在原处，旁边写“暂时查不到，请重试”。等真查到了，再决定它该怎么显示。

## 读后有感

最容易省掉的一步，是把服务恢复以后那半场也演完。断开时看见了报错，接上以后看见了按钮，似乎就能收工了。可要是中间顺手刷新过网页，读者手边那个“重试”，从头到尾就没人按过。

## 思考

现在把 `renew_loan` 挪到第一页，第二页仍然超时。产品想在工具名旁边标“已找到”，同时在清单上方标“加载未完成”。这两个提示能同时成立吗？上面函数的返回值还能把这件事说清楚吗？
