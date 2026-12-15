---
title: "年月时长与年月时长相除：Java 查询实验 divide-yearMonthDuration-by-yearMonthDuration"
description: "几轮点名人数没变，细看结果才有意思。从 xs:yearMonthDuration(\"P0Y0M\") div xs:yearMonthDuration(\"P0Y1M\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"0\" → \"-2.5\" → \"12006\"。"
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:yearMonthDuration(\"P0Y0M\") div xs:yearMonthDuration(\"P0Y1M\")",
            "xs:yearMonthDuration(\"P3Y4M\") div xs:yearMonthDuration(\"-P1Y4M\")",
            "xs:yearMonthDuration(\"P1000Y6M\") div xs:yearMonthDuration(\"P0Y1M\")"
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
  xs:decimal = [0]
items = 1
  xs:decimal = [-2.5]
items = 1
  xs:decimal = [12006]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/divide-yearMonthDuration-by-yearMonthDuration.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/divide-yearMonthDuration-by-yearMonthDuration.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [求节点并集：Java 查询实验 union](/zh/blog/java-xquery-op-union/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

从 `xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")` 得到的 `0` 属于 `xs:decimal`。这组查询的每一次输出都是这个类型，最后一条的值为 `12006`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `xs:yearMonthDuration("P0Y0M") div xs:yearMonthDuration("P0Y1M")` 的结果 `0` 按文本保存，读回时怎样恢复 `xs:decimal`？如果你保留了原始类型，还需要哪些转换？
