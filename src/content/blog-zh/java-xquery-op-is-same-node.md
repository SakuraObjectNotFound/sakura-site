---
title: "判断节点身份：Java 查询实验 is-same-node"
description: "从 declare variable $var := <elem/>; $var is $var 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、2 项。只拿第一项就走，哪一轮会落下东西？"
pubDate: 2026-03-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `declare variable $var := <elem/>; $var is $var`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、1、2 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "declare variable $var := <elem/>; $var is $var",
            "declare variable $var := <elem/>; <a>{$var}</a>/elem[1] is $var",
            "declare variable $e := attribute name {()}; $e is $e, <is/> is <is/>"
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
items = 2
  xs:boolean = [true]
  xs:boolean = [false]
```

节点有身份和文档位置。即使两个节点打印出相同的文本，也有可能是两次构造得到的不同节点。做集合或排序检查时先追踪来源。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/is-same-node.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/is-same-node.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [数值加法：Java 查询实验 numeric-add](/zh/blog/java-xquery-op-numeric-add/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 `declare variable $e := attribute name {()}; $e is $e, <is/> is <is/>` 交给只读首项的调用方，能留下的就只有 `true`。本次查询共返回 2 项，最后一项是 `false`。只断言第一项，少返回 1 项也可能通过。

## 思考

回到 `declare variable $var := <elem/>; $var is $var` 所在的这组查询。怎样为第 3 组的 2 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
