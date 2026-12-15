---
title: "执行显式类型转换：Java 查询实验 CastExpr.derived"
description: "数量打成平手，内容和类型还得加赛。从 xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN 开始，Saxon-HE 12.5 每轮返回一项，类型依次为 xs:NMTOKEN → xs:int → xs:language。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN",
            "let $value := xs:long(10) return $value cast as xs:int",
            "xs:language('en-gb') cast as xs:language"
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
  xs:NMTOKEN = [NMTOKEN]
items = 1
  xs:int = [10]
items = 1
  xs:language = [en-gb]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/CastExpr.derived.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/CastExpr.derived.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [沿 XML 树选择节点：Java 查询实验 AxisStep.following-sibling](/zh/blog/java-xquery-prod-axisstep-following-sibling/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

`xs:NMTOKEN('NMTOKEN') cast as xs:NMTOKEN` 和第 2 条都只返回一项，类型却从 `xs:NMTOKEN` 换成了 `xs:int`。我会在调用 `getStringValue()` 前读出类型。等到只剩字符串，就得靠猜了。

## 思考

如果调用方只接受 `xs:NMTOKEN`，它该怎样处理 `let $value := xs:long(10) return $value cast as xs:int` 给出的 `xs:int`？
