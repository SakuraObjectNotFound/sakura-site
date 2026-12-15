---
title: "查出值出现的位置：Java 查询实验 index-of"
description: "只拿第一项就走，哪一轮会落下东西？从 index-of(exactly-one((1 to 10)[. div 5 = 1]),5) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、2、1 项。"
pubDate: 2026-02-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `index-of(exactly-one((1 to 10)[. div 5 = 1]),5)`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、2、1 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "index-of(exactly-one((1 to 10)[. div 5 = 1]),5)",
            "index-of((1 to 10,(1 to 10)[. mod 2 = 0]),4)",
            "boolean(index-of((1 to 10)[. mod 2 = 0],4))"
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
  xs:integer = [1]
items = 2
  xs:integer = [4]
  xs:integer = [12]
items = 1
  xs:boolean = [true]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/index-of.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/index-of.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时长中取天数：Java 查询实验 days-from-duration](/zh/blog/java-xquery-fn-days-from-duration/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

我把 `index-of((1 to 10,(1 to 10)[. mod 2 = 0]),4)` 交给只读首项的调用方，能留下的就只有 `4`。本次查询共返回 2 项，最后一项是 `12`。只断言第一项，少返回 1 项也可能通过。

## 思考

回到 `index-of(exactly-one((1 to 10)[. div 5 = 1]),5)` 所在的这组查询。怎样为第 2 组的 2 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
