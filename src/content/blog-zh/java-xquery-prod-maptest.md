---
title: "检查映射类型：Java 查询实验 MapTest"
description: "从 map{1:\"London\", \"London\":1} instance of map(*) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:boolean → xs:boolean → xs:integer。数量打成平手，内容和类型还得加赛。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `map{1:"London", "London":1} instance of map(*)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "map{1:\"London\", \"London\":1} instance of map(*)",
            "map{1:\"London\", \"London\":1} instance of map(xs:integer, xs:string)",
            "map{1:2, 2:4, 3:6}(2)"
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
  xs:boolean = [false]
items = 1
  xs:integer = [4]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/MapTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/MapTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [构造字符串：Java 查询实验 StringConstructor](/zh/blog/java-xquery-prod-stringconstructor/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`map{1:"London", "London":1} instance of map(*)` 和第 3 条都只返回一项，类型却从 `xs:boolean` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:boolean`，它该怎样处理 `map{1:2, 2:4, 3:6}(2)` 给出的 `xs:integer`？
