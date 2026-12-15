---
title: "用分隔符连接文本：Java 查询实验 string-join"
description: "几轮点名人数没变，细看结果才有意思。从 fn:string-join(string-to-codepoints('abc'), '-') 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:integer → xs:boolean。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:string-join(string-to-codepoints('abc'), '-')`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string-join(string-to-codepoints('abc'), '-')",
            "fn:count(fn:string-join(\"\",\"A Character String\"))",
            "string-join((\"abc\", \"def\"), \"\") eq \"abcdef\""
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
  xs:string = [97-98-99]
items = 1
  xs:integer = [1]
items = 1
  xs:boolean = [true]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/string-join.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/string-join.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按结构比较结果：Java 查询实验 deep-equal](/zh/blog/java-xquery-fn-deep-equal/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`fn:string-join(string-to-codepoints('abc'), '-')` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:integer`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `fn:count(fn:string-join("","A Character String"))` 给出的 `xs:integer`？
