---
title: "转换为大写文本：Java 查询实验 upper-case"
description: "同样的条目数，能放心用同一个类型接吗？从 fn:upper-case(xs:string(\"This is a characte\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:string → xs:boolean → xs:string。"
pubDate: 2026-06-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:upper-case(xs:string("This is a characte"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:upper-case(xs:string(\"This is a characte\"))",
            "fn:upper-case(\"abc\") and fn:upper-case(\"abc\")",
            "fn:concat(fn:upper-case(\"abcde\"), fn:upper-case(\"fghi\"))"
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
  xs:string = [THIS IS A CHARACTE]
items = 1
  xs:boolean = [true]
items = 1
  xs:string = [ABCDEFGHI]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/upper-case.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/upper-case.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [检查子串：Java 查询实验 contains](/zh/blog/java-xquery-fn-contains/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`fn:upper-case(xs:string("This is a characte"))` 和第 2 条都只返回一项，类型却从 `xs:string` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:string`，它该怎样处理 `fn:upper-case("abc") and fn:upper-case("abc")` 给出的 `xs:boolean`？
