---
title: "日时分秒时长相除：Java 查询实验 divide-dayTimeDuration"
description: "座位都坐满了，看看每轮坐的是谁。从 (xs:dayTimeDuration(\"P10DT01H01M\") div -2.0) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:dayTimeDuration → xs:string → xs:dayTimeDuration。"
pubDate: 2026-07-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `(xs:dayTimeDuration("P10DT01H01M") div -2.0)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(xs:dayTimeDuration(\"P10DT01H01M\") div -2.0)",
            "fn:string(xs:dayTimeDuration(\"P03DT04H08M\") div 2.0)",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") div xs:double(\"0.1\")"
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
  xs:dayTimeDuration = [-P5DT30M30S]
items = 1
  xs:string = [P1DT14H4M]
items = 1
  xs:dayTimeDuration = [PT0S]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/divide-dayTimeDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/divide-dayTimeDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [比较节点的文档后序位置：Java 查询实验 node-after](/zh/blog/java-xquery-op-node-after/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`(xs:dayTimeDuration("P10DT01H01M") div -2.0)` 和第 2 条都只返回一项，类型却从 `xs:dayTimeDuration` 换成了 `xs:string`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:dayTimeDuration`，它该怎样处理 `fn:string(xs:dayTimeDuration("P03DT04H08M") div 2.0)` 给出的 `xs:string`？
