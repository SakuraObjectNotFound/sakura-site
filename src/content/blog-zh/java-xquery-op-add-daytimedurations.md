---
title: "日时分秒时长相加：Java 查询实验 add-dayTimeDurations"
description: "座位都坐满了，看看每轮坐的是谁。从 xs:dayTimeDuration(\"P2DT12H5M\") + xs:dayTimeDuration(\"P5DT12H\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"P8DT5M\" → \"PT0S\" → \"P15DT11H59M59S\"。"
pubDate: 2026-02-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:dayTimeDuration(\"P2DT12H5M\") + xs:dayTimeDuration(\"P5DT12H\")",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") + xs:dayTimeDuration(\"P0DT0H0M0S\")",
            "xs:dayTimeDuration(\"P0DT0H0M0S\") + xs:dayTimeDuration(\"P15DT11H59M59S\")"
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
  xs:dayTimeDuration = [P8DT5M]
items = 1
  xs:dayTimeDuration = [PT0S]
items = 1
  xs:dayTimeDuration = [P15DT11H59M59S]
```

日期、时刻、按月计的时长和按秒计的时长属于不同类型。先圈出每个构造函数，再标记表达式里出现的显式时区；跨月与跨午夜的边界要分别验收。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/add-dayTimeDurations.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/add-dayTimeDurations.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检验十六进制二进制值的相等性：Java 查询实验 hexBinary-equal](/zh/blog/java-xquery-op-hexbinary-equal/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

从 `xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")` 得到的 `P8DT5M` 属于 `xs:dayTimeDuration`。这组查询的每一次输出都是这个类型，最后一条的值为 `P15DT11H59M59S`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `xs:dayTimeDuration("P2DT12H5M") + xs:dayTimeDuration("P5DT12H")` 的结果 `P8DT5M` 按文本保存，读回时怎样恢复 `xs:dayTimeDuration`？如果你保留了原始类型，还需要哪些转换？
