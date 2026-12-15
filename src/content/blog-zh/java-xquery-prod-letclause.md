---
title: "给中间结果命名：Java 查询实验 LetClause"
description: "从 let $var as xs:string := \"A String\" return $var 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:boolean。计数器给了同一个答案，换个问题考考它。"
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `let $var as xs:string := "A String" return $var`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "let $var as xs:string := \"A String\" return $var",
            "let $var as xs:boolean := fn:true() return $var",
            "let $var as xs:boolean := fn:false() return $var"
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
  xs:string = [A String]
items = 1
  xs:boolean = [true]
items = 1
  xs:boolean = [false]
```

把表达式拆成“当前有哪些条目”和“下一步对每一项做什么”。筛选或展开后，位置编号可能改变；在过滤前后分别记录一次序列最容易看出变化。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/LetClause.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/LetClause.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [沿 XML 树选择节点：Java 查询实验 AxisStep](/zh/blog/java-xquery-prod-axisstep/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`let $var as xs:string := "A String" return $var` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `let $var as xs:boolean := fn:true() return $var` 给出的 `xs:boolean`？
