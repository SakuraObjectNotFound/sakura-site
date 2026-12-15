---
title: "组织元素内容：Java 查询实验 DirElemContent.whitespace"
description: "计数这场比赛平局，别漏看类型栏。从 string(<a> {1} <b> {1} </b> </a>) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:string → xs:boolean。"
pubDate: 2026-08-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `string(<a> {1} <b> {1} </b> </a>)`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "string(<a> {1} <b> {1} </b> </a>)",
            "string(<e>123<b>XX</b>abc</e>)",
            "string(<e>'a''a'''a\"a\"\"a\"\"\"a\"</e>) eq \"'a''a'''a\"\"a\"\"\"\"a\"\"\"\"\"\"a\"\"\""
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
  xs:string = [11]
items = 1
  xs:string = [123XXabc]
items = 1
  xs:boolean = [true]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/DirElemContent.whitespace.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DirElemContent.whitespace.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [为连续记录划分窗口：Java 查询实验 WindowClause](/zh/blog/java-xquery-prod-windowclause/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

`string(<a> {1} <b> {1} </b> </a>)` 和第 3 条都只返回一项，类型却从 `xs:string` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `string(<e>'a''a'''a"a""a"""a"</e>) eq "'a''a'''a""a""""a""""""a"""` 给出的 `xs:boolean`？
