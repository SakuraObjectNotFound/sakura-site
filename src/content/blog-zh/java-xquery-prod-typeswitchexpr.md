---
title: "按输入类型分派：Java 查询实验 TypeswitchExpr"
description: "计数器给了同一个答案，换个问题考考它。从 xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:integer → xs:boolean。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)",
            "typeswitch (<e/>) \n\t case xs:integer | xs:string return 1\n\t default $v return 0",
            "typeswitch ((1 to 10)[. mod 2 = 0]) case xs:integer+ return false() default return true()"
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
  xs:string = [true]
items = 1
  xs:integer = [0]
items = 1
  xs:boolean = [false]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/TypeswitchExpr.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/TypeswitchExpr.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [在转换前检查类型：Java 查询实验 CastableExpr](/zh/blog/java-xquery-prod-castableexpr/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`xs:string((1 to 10)[. mod 2 = 0] instance of xs:integer+)` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `typeswitch (<e/>) case xs:integer | xs:string return 1 default $v return 0` 给出的 `xs:integer`？
