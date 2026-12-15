---
title: "传递函数参数：Java 查询实验 FunctionCall"
description: "盯着字符容易看走眼，条目数为零可有讲究。从 let $f := function($x) {} return $f(2) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 0、1、1 项。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `let $f := function($x) {} return $f(2)`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 0、1、1 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $f := function($x) {}\n         return $f(2)",
            "string-join((<a>X</a>, <a>Y</a>, <a>Z</a>), '')",
            "generate-id(<a/>) castable as xs:NCName"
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
items = 0
items = 1
  xs:string = [XYZ]
items = 1
  xs:boolean = [true]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/FunctionCall.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/FunctionCall.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [用谓词筛选条目：Java 查询实验 Predicate](/zh/blog/java-xquery-prod-predicate/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`let $f := function($x) {} return $f(2)` 的结果是空序列。这里的 `items = 0` 很关键。即使一项的值为空字符串，Java 也会进一次循环，这条查询却一次也不进。

## 思考

回到 `let $f := function($x) {} return $f(2)` 所在的这组查询。第 1 条查询若改为返回 `("")`，`count` 和 `exists` 各会给出什么结果？调用方能保留这两种空值的区别吗？
