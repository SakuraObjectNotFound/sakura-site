---
title: "查询函数的参数个数：Java 查询实验 function-arity"
description: "条目数很有默契，值和类型也这么整齐吗？从 fn:function-arity( function($node){name($node)} ) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"1\" → \"2\"。"
pubDate: 2026-03-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:function-arity( function($node){name($node)} )`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:function-arity( function($node){name($node)} )",
            "fn:function-arity( function($arg1, $arg2)\n                               { subsequence($arg1, $arg2, 1) } )"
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
items = 1
  xs:integer = [2]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/function-arity.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/function-arity.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [读取文本的码点：Java 查询实验 string-to-codepoints](/zh/blog/java-xquery-fn-string-to-codepoints/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

从 `fn:function-arity( function($node){name($node)} )` 得到的 `1` 属于 `xs:integer`。这组查询的每一次输出都是这个类型，最后一条的值为 `2`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `fn:function-arity( function($node){name($node)} )` 的结果 `1` 按文本保存，读回时怎样恢复 `xs:integer`？如果你保留了原始类型，还需要哪些转换？
