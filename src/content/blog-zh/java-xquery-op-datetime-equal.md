---
title: "检验日期时间的相等性：Java 查询实验 dateTime-equal"
description: "每轮一样多，下一步该查条目的身份证了。从 xs:dateTime(\"1996-04-07T01:40:52Z\") eq xs:dateTime(\"1970-01-01T00:00:00Z\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"false\" → \"true\"。"
pubDate: 2026-03-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:dateTime("1996-04-07T01:40:52Z") eq xs:dateTime("1970-01-01T00:00:00Z")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dateTime(\"1996-04-07T01:40:52Z\") eq xs:dateTime(\"1970-01-01T00:00:00Z\")",
            "xs:dateTime(\"1970-01-01T00:00:00Z\") ne xs:dateTime(\"1996-04-07T01:40:52Z\")"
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
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/dateTime-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/dateTime-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验日时分秒时长的大于比较：Java 查询实验 dayTimeDuration-greater-than](/zh/blog/java-xquery-op-daytimeduration-greater-than/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`xs:dateTime("1996-04-07T01:40:52Z") eq xs:dateTime("1970-01-01T00:00:00Z")` 交给 Java 的是布尔值 `false`。我会给这个测试再加一条断言，核对序列里的项确实是 `xs:boolean`。把字符串 `"false"` 交给 `fn:boolean`，结果反而是 `true`，因为它有五个字符。

## 思考

`xs:dateTime("1996-04-07T01:40:52Z") eq xs:dateTime("1970-01-01T00:00:00Z")` 得到 `false`。如果把它的输出写成字符串再读回来，用 `xs:boolean` 转换和用 `fn:boolean` 判断，哪种做法能保留原来的真假？再试一下相反的值。
