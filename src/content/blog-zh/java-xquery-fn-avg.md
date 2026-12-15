---
title: "给一组值求平均：Java 查询实验 avg"
description: "数量这一关没分出胜负。让返回值上台。从 fn:avg((xs:short(\"-32768\"),xs:short(\"-32768\"))) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-32768\" → \"-0.5\" → \"-19046\"。"
pubDate: 2026-04-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:avg((xs:short("-32768"),xs:short("-32768")))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:avg((xs:short(\"-32768\"),xs:short(\"-32768\")))",
            "fn:avg((xs:short(\"-32768\"),xs:short(\"32767\")))",
            "fn:avg((xs:short(\"-5324\"),xs:short(\"-32768\")))"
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
  xs:decimal = [-32768]
items = 1
  xs:decimal = [-0.5]
items = 1
  xs:decimal = [-19046]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/avg.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/avg.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [按图样输出数值：Java 查询实验 format-number](/zh/blog/java-xquery-fn-format-number/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

从 `fn:avg((xs:short("-32768"),xs:short("-32768")))` 得到的 `-32768` 属于 `xs:decimal`。这组查询的每一次输出都是这个类型，最后一条的值为 `-19046`。给 Java 字段选类型时，我会把这两条样例一起拿来试。

## 思考

只把 `fn:avg((xs:short("-32768"),xs:short("-32768")))` 的结果 `-32768` 按文本保存，读回时怎样恢复 `xs:decimal`？如果你保留了原始类型，还需要哪些转换？
