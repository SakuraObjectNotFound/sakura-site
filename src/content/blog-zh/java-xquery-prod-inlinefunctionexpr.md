---
title: "构造内联函数：Java 查询实验 InlineFunctionExpr"
description: "这组结果有个空座，别给它填上空字符串。从 let $pi := function(){3.14159} return $pi() 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、0 项。"
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `let $pi := function(){3.14159} return $pi()`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、1、0 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $pi := function(){3.14159} return $pi()",
            "let $f := function($x){$x+1} return $f(2)",
            "let $void := function(){} return $void()"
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
  xs:decimal = [3.14159]
items = 1
  xs:integer = [3]
items = 0
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/InlineFunctionExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/InlineFunctionExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [处理查询异常：Java 查询实验 TryCatchExpr](/zh/blog/java-xquery-prod-trycatchexpr/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`let $void := function(){} return $void()` 的结果是空序列。这里的 `items = 0` 很关键。即使一项的值为空字符串，Java 也会进一次循环，这条查询却一次也不进。

## 思考

回到 `let $pi := function(){3.14159} return $pi()` 所在的这组查询。第 3 条查询若改为返回 `("")`，`count` 和 `exists` 各会给出什么结果？调用方能保留这两种空值的区别吗？
