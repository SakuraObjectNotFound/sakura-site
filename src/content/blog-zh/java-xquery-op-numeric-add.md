---
title: "数值加法：Java 查询实验 numeric-add"
description: "几轮点名人数没变，细看结果才有意思。从 xs:positiveInteger(10) + xs:negativeInteger(-5) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:integer。"
pubDate: 2026-03-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:positiveInteger(10) + xs:negativeInteger(-5)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:positiveInteger(10) + xs:negativeInteger(-5)",
            "(xs:float(6) + xs:float(2)) instance of xs:float",
            "xs:unsignedShort(\"0\") + xs:unsignedShort(\"44633\")"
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
  xs:integer = [5]
items = 1
  xs:boolean = [true]
items = 1
  xs:integer = [44633]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · op/numeric-add.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/op/numeric-add.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [生成连续整数：Java 查询实验 to](/zh/blog/java-xquery-op-to/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

`xs:positiveInteger(10) + xs:negativeInteger(-5)` 和第 2 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `(xs:float(6) + xs:float(2)) instance of xs:float` 给出的 `xs:boolean`？
