---
title: "从时刻中取时区：Java 查询实验 timezone-from-time"
description: "从 fn:timezone-from-time(xs:time(\"23:20:59-00:00\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:dayTimeDuration → xs:dayTimeDuration → xs:boolean。同样的条目数，能放心用同一个类型接吗？"
pubDate: 2026-10-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:timezone-from-time(xs:time("23:20:59-00:00"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:timezone-from-time(xs:time(\"23:20:59-00:00\"))",
            "fn:timezone-from-time(xs:time(\"13:20:00-05:00\"))",
            "empty(timezone-from-time(xs:time(\"23:43:12.765\")))"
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
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [-PT5H]
items = 1
  xs:boolean = [true]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/timezone-from-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/timezone-from-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [取有效布尔值的反值：Java 查询实验 not](/zh/blog/java-xquery-fn-not/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`fn:timezone-from-time(xs:time("23:20:59-00:00"))` 和第 3 条都只返回一项，类型却从 `xs:dayTimeDuration` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:dayTimeDuration`，它该怎样处理 `empty(timezone-from-time(xs:time("23:43:12.765")))` 给出的 `xs:boolean`？
