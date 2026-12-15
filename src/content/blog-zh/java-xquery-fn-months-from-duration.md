---
title: "从时长中取月数：Java 查询实验 months-from-duration"
description: "同样的条目数，能放心用同一个类型接吗？从 fn:months-from-duration(xs:dayTimeDuration('P1D')) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"2\" → \"3\"。"
pubDate: 2026-09-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:months-from-duration(xs:dayTimeDuration('P1D'))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:months-from-duration(xs:dayTimeDuration('P1D'))",
            "fn:months-from-duration(xs:duration(\"P1Y2M3DT10H30M\"))",
            "fn:months-from-duration(xs:yearMonthDuration(\"P20Y15M\"))"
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
  xs:integer = [0]
items = 1
  xs:integer = [2]
items = 1
  xs:integer = [3]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/months-from-duration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/months-from-duration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [约束结果最多有一项：Java 查询实验 zero-or-one](/zh/blog/java-xquery-fn-zero-or-one/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

从 `fn:months-from-duration(xs:dayTimeDuration('P1D'))` 得到的 `0` 属于 `xs:integer`。这组查询的每一次输出都是这个类型，最后一条的值为 `3`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `fn:months-from-duration(xs:dayTimeDuration('P1D'))` 的结果 `0` 按文本保存，读回时怎样恢复 `xs:integer`？如果你保留了原始类型，还需要哪些转换？
