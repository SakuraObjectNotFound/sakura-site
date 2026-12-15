---
title: "从日期中取时区：Java 查询实验 timezone-from-date"
description: "从 empty(timezone-from-date(xs:date(\"2004-10-12\"))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:dayTimeDuration → xs:dayTimeDuration。数量打成平手，内容和类型还得加赛。"
pubDate: 2026-01-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `empty(timezone-from-date(xs:date("2004-10-12")))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "empty(timezone-from-date(xs:date(\"2004-10-12\")))",
            "fn:timezone-from-date(xs:date(\"2000-06-12Z\"))",
            "fn:timezone-from-date(xs:date(\"1999-05-31-05:00\"))"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                var type = item instanceof net.sf.saxon.s9api.XdmAtomicValue atom
                        ? "xs:" + atom.getTypeName().getLocalName()
                        : item.getClass().getSimpleName();
                System.out.println("  " + type + " = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  xs:boolean = [true]
items = 1
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [-PT5H]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/timezone-from-date.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/timezone-from-date.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从日期时间中取年份：Java 查询实验 year-from-dateTime](/zh/blog/java-xquery-fn-year-from-datetime/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`empty(timezone-from-date(xs:date("2004-10-12")))` 和第 2 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:dayTimeDuration`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `fn:timezone-from-date(xs:date("2000-06-12Z"))` 给出的 `xs:dayTimeDuration`？
