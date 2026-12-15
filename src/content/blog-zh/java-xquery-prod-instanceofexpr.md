---
title: "检查运行时类型：Java 查询实验 InstanceofExpr"
description: "计数这场比赛平局，别漏看类型栏。从 <e a=\"\"/>/attribute::a instance of attribute(a) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"true\" → \"false\"。"
pubDate: 2026-06-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `<e a=""/>/attribute::a instance of attribute(a)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "<e a=\"\"/>/attribute::a instance of attribute(a)",
            "xs:date(\"2000-01-01+05:00\") instance of xs:time"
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
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/InstanceofExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/InstanceofExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从上下文查找条目：Java 查询实验 UnaryLookup](/zh/blog/java-xquery-prod-unarylookup/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`<e a=""/>/attribute::a instance of attribute(a)` 交给 Java 的是布尔值 `true`。我会给这个测试再加一条断言，核对序列里的项确实是 `xs:boolean`。把字符串 `"false"` 交给 `fn:boolean`，结果反而是 `true`，因为它有五个字符。

## 思考

`<e a=""/>/attribute::a instance of attribute(a)` 得到 `true`。如果把它的输出写成字符串再读回来，用 `xs:boolean` 转换和用 `fn:boolean` 判断，哪种做法能保留原来的真假？再试一下相反的值。
