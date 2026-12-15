---
title: "读取文本的码点：Java 查询实验 string-to-codepoints"
description: "从 fn:exists(fn:string-to-codepoints(\"A String\")) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、8、1 项。同一组实验，返回队伍忽长忽短。"
pubDate: 2026-03-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:exists(fn:string-to-codepoints("A String"))`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、8、1 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:exists(fn:string-to-codepoints(\"A String\"))",
            "fn:string-to-codepoints(xs:string(\"A String\"))",
            "fn:empty(fn:string-to-codepoints(\"A String\"))"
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
items = 8
  xs:integer = [65]
  xs:integer = [32]
  xs:integer = [83]
  xs:integer = [116]
  xs:integer = [114]
  xs:integer = [105]
  xs:integer = [110]
  xs:integer = [103]
items = 1
  xs:boolean = [false]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/string-to-codepoints.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string-to-codepoints.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [规范化 Unicode 文本：Java 查询实验 normalize-unicode](/zh/blog/java-xquery-fn-normalize-unicode/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

我把 `fn:string-to-codepoints(xs:string("A String"))` 交给只读首项的调用方，能留下的就只有 `65`。本次查询共返回 8 项，最后一项是 `103`。只断言第一项，少返回 7 项也可能通过。

## 思考

回到 `fn:exists(fn:string-to-codepoints("A String"))` 所在的这组查询。怎样为第 2 组的 8 项结果写一个测试，让它既能发现漏项，也能发现顺序变化？
