---
title: "汇总序列数值：Java 查询实验 sum"
description: "在 Java 17 中用 Saxon-HE 12.5 汇总序列数值。本例并排记录每次查询返回的条目数量和内容，跟踪 sum 在不同输入上的结果。"
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:sum((xs:short("-32768"),xs:short("32767")))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:sum((xs:short(\"-32768\"),xs:short(\"32767\")))",
            "fn:sum((xs:short(\"-27444\"),xs:short(\"-5324\")))",
            "sum((xs:float(1), 2, xs:untypedAtomic(\"3\"))) eq 6"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  value = [-1]
items = 1
  value = [-32768]
items = 1
  value = [true]
```

把输入数值类型和输出数值写在一起。显示相同的两个数字可能分别来自整数、十进制数或双精度数，后续的除法与舍入会用到这项区别。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/sum.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/sum.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [把国际化资源标识转为 URI：Java 查询实验 iri-to-uri](/zh/blog/java-xquery-fn-iri-to-uri/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
第一组返回 `["-1"]`，第二组是 `["-32768"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `-1`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
