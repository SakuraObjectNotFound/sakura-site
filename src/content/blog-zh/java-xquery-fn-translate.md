---
title: "按字符映射转换文本：Java 查询实验 translate"
description: "数完条目先别下班，再翻翻每一项的名牌。从 fn:string-length(fn:translate(\"ABC\",\"ABC\",\"ABC\")) 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:integer → xs:boolean → xs:string。"
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:string-length(fn:translate("ABC","ABC","ABC"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:string-length(fn:translate(\"ABC\",\"ABC\",\"ABC\"))",
            "translate(\"argstr\", \"\", \"matrs\") eq \"argstr\"",
            "fn:string(fn:translate(\"ABC\", \"ABC\", \"ABC\"))"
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
  xs:integer = [3]
items = 1
  xs:boolean = [true]
items = 1
  xs:string = [ABC]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/translate.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/translate.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时刻中取秒数：Java 查询实验 seconds-from-time](/zh/blog/java-xquery-fn-seconds-from-time/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

`fn:string-length(fn:translate("ABC","ABC","ABC"))` 和第 2 条都只返回一项，类型却从 `xs:integer` 换成了 `xs:boolean`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:integer`，它该怎样处理 `translate("argstr", "", "matrs") eq "argstr"` 给出的 `xs:boolean`？
