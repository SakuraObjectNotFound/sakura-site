---
title: "检查数组类型：Java 查询实验 ArrayTest"
description: "从 <chapter ref=\"{[1, 5 to 7, 9]}\"/>/@ref/string() 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:boolean。单看数量像复制粘贴，展开内容再判断。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `<chapter ref="{[1, 5 to 7, 9]}"/>/@ref/string()`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "<chapter ref=\"{[1, 5 to 7, 9]}\"/>/@ref/string()",
            "[(\"A\", \"B\"), \"C\"] instance of array(xs:string)",
            "[xs:integer(\"10\")] instance of array(xs:decimal)"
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
  xs:string = [1 5 6 7 9]
items = 1
  xs:boolean = [false]
items = 1
  xs:boolean = [true]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/ArrayTest.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/ArrayTest.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按输入类型分派：Java 查询实验 TypeswitchExpr](/zh/blog/java-xquery-prod-typeswitchexpr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`<chapter ref="{[1, 5 to 7, 9]}"/>/@ref/string()` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `[("A", "B"), "C"] instance of array(xs:string)` 给出的 `xs:boolean`？
