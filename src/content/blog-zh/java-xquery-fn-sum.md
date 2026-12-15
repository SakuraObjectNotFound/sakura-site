---
title: "汇总序列数值：Java 查询实验 sum"
description: "计数这场比赛平局，别漏看类型栏。从 fn:sum((xs:short(\"-32768\"),xs:short(\"32767\"))) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:integer → xs:boolean。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:sum((xs:short("-32768"),xs:short("32767")))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:sum((xs:short(\"-32768\"),xs:short(\"32767\")))",
            "fn:sum((xs:short(\"-27444\"),xs:short(\"-5324\")))",
            "sum((xs:float(1), 2, xs:untypedAtomic(\"3\"))) eq 6"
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
  xs:integer = [-1]
items = 1
  xs:integer = [-32768]
items = 1
  xs:boolean = [true]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/sum.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/sum.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [把国际化资源标识转为 URI：Java 查询实验 iri-to-uri](/zh/blog/java-xquery-fn-iri-to-uri/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

`fn:sum((xs:short("-32768"),xs:short("32767")))` 和第 3 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `sum((xs:float(1), 2, xs:untypedAtomic("3"))) eq 6` 给出的 `xs:boolean`？
