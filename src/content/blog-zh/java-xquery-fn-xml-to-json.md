---
title: "将 XML 表示还原为 JSON：Java 查询实验 xml-to-json"
description: "从 xml-to-json(json-to-xml('\"\\\\\\/\\\"\\r\\t\\n\\u0020\"')) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、1 项。每轮一样多，下一步该查条目的身份证了。"
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `xml-to-json(json-to-xml('"\\\/\"\r\t\n\u0020"'))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xml-to-json(json-to-xml('\"\\\\\\/\\\"\\r\\t\\n\\u0020\"'))",
            "xml-to-json(json-to-xml('[\"A\", \"B\", \"C\", \"D\", \"E\"]'))",
            "xml-to-json(json-to-xml('[true, false]'))"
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
  xs:string = ["\\\/\"\r\t\n "]
items = 1
  xs:string = [["A","B","C","D","E"]]
items = 1
  xs:string = [[true,false]]
```

先看结果属于节点、原子值还是容器，再决定是否序列化。读取字符串值会丢掉一部分结构；若要验证名称、命名空间或子项，应对原结果做断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/xml-to-json.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/xml-to-json.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时长中取年数：Java 查询实验 years-from-duration](/zh/blog/java-xquery-fn-years-from-duration/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

`xml-to-json(json-to-xml('"\\\/\"\r\t\n\u0020"'))` 给出一个字符串。把结果 `"\\\/\"\r\t\n "` 按 Unicode 码点逐个数，一共有 15 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `"\\\/\"\r\t\n "` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
