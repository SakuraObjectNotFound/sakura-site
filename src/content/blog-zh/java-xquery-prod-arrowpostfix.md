---
title: "用箭头传递函数输入：Java 查询实验 ArrowPostfix"
description: "单看数量像复制粘贴，展开内容再判断。从 \"Tu\" => (map{\"Mo\": \"Monday\", \"Tu\": \"Tuesday\"})() 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"Tuesday\" → \"first\" → \"$3\"。"
pubDate: 2026-07-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `"Tu" => (map{"Mo": "Monday", "Tu": "Tuesday"})()`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "\"Tu\" => (map{\"Mo\": \"Monday\", \"Tu\": \"Tuesday\"})()",
            "(\"first\",\"second\",\"third\",\"fourth\")=>head()",
            "let $usd := \"$\" => concat(?) return $usd(3)"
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
  xs:string = [Tuesday]
items = 1
  xs:string = [first]
items = 1
  xs:string = [$3]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/ArrowPostfix.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/ArrowPostfix.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [构造文本节点：Java 查询实验 CompTextConstructor](/zh/blog/java-xquery-prod-comptextconstructor/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

`"Tu" => (map{"Mo": "Monday", "Tu": "Tuesday"})()` 给出一个字符串。把结果 `Tuesday` 按 Unicode 码点逐个数，一共有 7 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `Tuesday` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
